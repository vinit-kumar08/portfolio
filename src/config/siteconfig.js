export const site = {
  name: "Vinit",
  email: "vinitkumar25633@example.com",            // TODO
  github: "https://github.com/vinit-kumar08", // TODO
  linkedin: "https://www.linkedin.com/in/vinit-kumar-259152343/", // TODO
  photo: "/photo.jpg",
  available: true,
  nav: ["About", "Skills", "Projects", "Mindset", "Journey", "Contact"],
  ticker: ["Artificial Intelligence", "Machine Learning", "Systems", "Software Engineering"],

  about: {
    intro:
      "I'm a Computer Science Engineering student interested in AI, intelligent systems, software engineering, and emerging technologies. I learn best by building, so most of what I know comes from turning ideas into working projects.",
    philosophy:
      "Understand the problem first, then the tools. Good engineering starts with curiosity about why something works, not only how to make it run.",
    academic: [
      { label: "Degree", value: "B.Tech in Computer Science Engineering" }, // TODO: confirm
      { label: "University", value: "I.K. Gujral Punjab Technical University" },                        // TODO
      { label: "Year", value: "3rd" },                                // TODO
    ],
    learning: ["Deep Learning", "Generative AI", "Operating Systems", "System Architecture"],
  },

  // level: "experienced" or "learning" — be honest, this is shown on the site
  skills: [
    { category: "Programming", items: [
      { name: "Python", level: "experienced" },
      { name: "C", level: "experienced" },
      { name: "C++", level: "experienced" },
      { name: "JavaScript", level: "experienced" },
      { name: "PHP", level: "experienced" },
    ]},
    { category: "Artificial Intelligence", items: [
      { name: "Machine Learning", level: "learning" },
      { name: "Deep Learning", level: "learning" },
      { name: "Generative AI", level: "learning" },
    ]},
    { category: "Web Development", items: [
      { name: "HTML", level: "experienced" },
      { name: "CSS", level: "experienced" },
      { name: "React", level: "learning" },
    ]},
    { category: "Backend", items: [
      { name: "FastAPI", level: "learning" },
      { name: "PHP", level: "experienced" },
    ]},
    { category: "Databases", items: [
      { name: "MySQL", level: "experienced" },
      { name: "SQL", level: "experienced" },
    ]},
    { category: "Tools", items: [
      { name: "Git", level: "experienced" },
      { name: "GitHub", level: "experienced" },
      { name: "VS Code", level: "experienced" },
    ]},
  ],

  projects: [
    {
      number: "01",
      title: "EchoText AI",
      description:
        "An intelligent accessibility ecosystem designed to improve communication access for deaf and hard-of-hearing people, grounded in real-world accessibility research.",
      highlights: ["Speech-to-text", "Speaker identification", "Sound event awareness", "Context-aware accessibility"],
      stack: [],                       // TODO: add the tech you actually used
      logo: "", 
      visual: "echotext",
      github: "",                      // TODO: repo link, leave "" to hide button
      live: "",                        // TODO: demo link, leave "" to hide button
    },
    {
      number: "02",
      title: "Sehat Mitra AI",
      description:
        "An AI-powered healthcare assistance project built with modern AI APIs, including Gemini and Grok.",
      highlights: [],
      stack: ["Gemini API", "Grok API"], // TODO: add the rest
      logo: "", 
      visual: "sehat",
      github: "https://github.com/SIC-Hackathon-ptu/EchoText-AI",
      live: "",
    },
    {
      number: "03",
      title: "EduRegistry",
      description: "A Student Information Management Portal for managing student records.",
      highlights: [],
      stack: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
      logo: "",
      visual: "eduregistry",
      github: "",
      live: "",
    },
  ],
    mindset: [
    { title: "Artificial Intelligence", pattern: "rings",
      text: "Systems that perceive, reason, and act. I'm interested in how intelligence can be engineered, not just used." },
    { title: "Machine Learning", pattern: "trend",
      text: "Finding patterns in data and fitting models to them. Noise everywhere, signal if you look carefully." },
    { title: "Deep Learning", pattern: "layers",
      text: "Stacked layers that learn useful representations. A major focus of my current learning." },
    { title: "Operating Systems", pattern: "nested",
      text: "The layers beneath every program: processes, memory, scheduling. Understanding them makes you a better engineer." },
    { title: "System Architecture", pattern: "blocks",
      text: "How components fit together, communicate, and stay maintainable as things grow." },
    { title: "Problem Solving", pattern: "path",
      text: "Breaking a messy problem into steps, then finding the path from where I am to a working solution." },
    { title: "Emerging Technologies", pattern: "wave",
      text: "Staying curious about what's new, and testing it by building small things with it." },
  ],

  // status: "done" | "current" | "upcoming"  (be honest, edit as you grow)
  journey: [
    { period: "Add period", title: "Computer Science Fundamentals", status: "done",
      text: "Building the base: programming logic, data structures, and how computers work." },
    { period: "Add period", title: "Programming & Software Development", status: "done",
      text: "Learning languages and building software with Python, C, C++, JavaScript, and PHP." },
    { period: "Add period", title: "AI Exploration", status: "current",
      text: "Studying machine learning, deep learning, and generative AI." },
    { period: "Add period", title: "Real-World Project Development", status: "current",
      text: "Turning ideas into projects: EchoText AI, Sehat Mitra AI, and EduRegistry." },
    { period: "Next", title: "Intelligent Systems Engineering", status: "upcoming",
      text: "Where I'm heading: designing and building complete intelligent systems." },
  ],
};