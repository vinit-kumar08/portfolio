import os
import smtplib
import sqlite3
from email.message import EmailMessage
from pathlib import Path

from dotenv import load_dotenv
from fastapi import BackgroundTasks, FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr, Field

import json
import urllib.request

RESEND_API_KEY = os.getenv("RESEND_API_KEY")

load_dotenv()  # reads backend/.env

SMTP_USER = os.getenv("SMTP_USER")
SMTP_PASSWORD = os.getenv("SMTP_PASSWORD")
TO_EMAIL = os.getenv("TO_EMAIL", SMTP_USER)
ORIGINS = os.getenv("ALLOWED_ORIGINS", "http://localhost:5173").split(",")
DB_PATH = Path(__file__).parent / "messages.db"

app = FastAPI(title="Portfolio API")

# CORS: only your website may call this API from a browser
app.add_middleware(
    CORSMiddleware,
    allow_origins=ORIGINS,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)


def init_db():
    with sqlite3.connect(DB_PATH) as db:
        db.execute(
            """CREATE TABLE IF NOT EXISTS messages (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT, email TEXT, message TEXT,
                created_at TEXT DEFAULT CURRENT_TIMESTAMP
            )"""
        )


init_db()


class ContactForm(BaseModel):
    name: str = Field(min_length=1, max_length=100)
    email: EmailStr
    message: str = Field(min_length=5, max_length=2000)
    website: str = ""  # honeypot field: real people leave it empty


def send_email(form: ContactForm):
    subject = f"Portfolio message from {form.name}"
    body = f"From: {form.name} <{form.email}>\n\n{form.message}"

    # Option 1: Resend HTTP API (works on free hosting)
    if RESEND_API_KEY:
        payload = json.dumps({
            "from": "Portfolio <onboarding@resend.dev>",
            "to": [TO_EMAIL],
            "reply_to": form.email,
            "subject": subject,
            "text": body,
        }).encode()
        req = urllib.request.Request(
            "https://api.resend.com/emails",
            data=payload,
            headers={
                "Authorization": f"Bearer {RESEND_API_KEY}",
                "Content-Type": "application/json",
                "User-Agent": "portfolio-backend",
            },
        )
        try:
            urllib.request.urlopen(req, timeout=20)
        except Exception as e:
            print("Resend failed:", e)
        return

    # Option 2: Gmail SMTP (local development)
    if not SMTP_USER or not SMTP_PASSWORD:
        print("Email not configured; message saved to database only.")
        return
    msg = EmailMessage()
    msg["Subject"] = subject
    msg["From"] = SMTP_USER
    msg["To"] = TO_EMAIL
    msg["Reply-To"] = form.email
    msg.set_content(body)
    try:
        with smtplib.SMTP("smtp.gmail.com", 587, timeout=20) as server:
            server.starttls()
            server.login(SMTP_USER, SMTP_PASSWORD)
            server.send_message(msg)
    except Exception as e:
        print("Email failed:", e)  # message is already safe in the database


@app.get("/api/health")
def health():
    return {"status": "ok"}


@app.post("/api/contact")
def contact(form: ContactForm, background: BackgroundTasks):
    if form.website:                       # a bot filled the hidden field
        return {"ok": True}                # pretend success, save nothing

    with sqlite3.connect(DB_PATH) as db:   # 1) save first
        db.execute(
            "INSERT INTO messages (name, email, message) VALUES (?, ?, ?)",
            (form.name, form.email, form.message),
        )

    background.add_task(send_email, form)  # 2) email after replying
    return {"ok": True}