/* ==========================================================
   EDIT YOUR CONTENT HERE. You rarely need to touch the other files.
   Anything marked "placeholder" is sample text: replace it with your own.
   ========================================================== */

const PROFILE = {
  name: "Marvin Larosa",                        // placeholder
  tagline: "Building intelligent systems, one solution at a time.",
  roles: ["Backend Developer", "AI & Machine Learning Enthusiast", "Cybersecurity Explorer"],
  intro: "I’m interested in backend architecture, AI-assisted programming, machine learning and cybersecurity. I like building things that work reliably and understanding why they work.",
  photo: "",                                // for example "images/me.jpg"
  available: true,
  availabilityText: "Available for opportunities",
  email: "you@example.com",                 // placeholder
  github: "https://github.com/yourname",    // placeholder
  linkedin: "https://linkedin.com/in/yourname", // placeholder
  facebook: "",                             // optional: leave "" to hide
  resume: "resume.pdf"                      // put your resume file in this folder
};

const INTERESTS = [
  "Backend development and server-side architecture",
  "AI-assisted software development",
  "Artificial Intelligence and Machine Learning",
  "Cybersecurity and digital security",
  "Continuous learning and experimenting with emerging technologies"
];

/* Add or remove skills inside the lists. Add a new category by adding a new block. */
const SKILLS = {
  "Backend Development": [
    "Python", "JavaScript", "Node.js", "Express.js", "REST APIs",
    "Database Management", "Server-side Programming"
  ],
  "AI & Machine Learning": [
    "Python for AI and ML", "NumPy", "Pandas", "Matplotlib", "Scikit-learn",
    "Data Analysis", "Machine Learning Fundamentals", "AI-assisted Development"
  ],
  "Cybersecurity": [
    "Network Security Fundamentals", "Web Application Security",
    "Authentication and Authorization", "Encryption Fundamentals",
    "Vulnerability Awareness", "Ethical Hacking Fundamentals"
  ],
  "Tools & Technologies": [
    "Git and GitHub", "VS Code", "Jupyter Notebook", "Postman", "MySQL", "MongoDB"
  ]
};

/* Leave github/demo as "" to hide that button. image is a path like "images/sorsu.png". */
const PROJECTS = [
  {
    title: "The SorSU Attendance",
    category: "Full-Stack Applications",
    description: "A QR-code-based school attendance management system. Teachers generate attendance sessions, and students scan the QR code to record their attendance.",
    tech: ["QR Code", "Add your tech stack"],
    image: "", github: "", demo: "",
    featured: true
  },
  {
    title: "Sample REST API",
    category: "Backend Development",
    description: "Placeholder: describe a backend project, what it does and what you learned.",
    tech: ["Node.js", "Express.js"],
    image: "", github: "", demo: "", placeholder: true
  },
  {
    title: "Sample ML Experiment",
    category: "AI & Machine Learning",
    description: "Placeholder: describe a machine learning experiment, the data you used and the result.",
    tech: ["Python", "Scikit-learn"],
    image: "", github: "", demo: "", placeholder: true
  },
  {
    title: "Sample Data Analysis",
    category: "Data Science",
    description: "Placeholder: describe a dataset you explored and what you found.",
    tech: ["Pandas", "Matplotlib", "Jupyter Notebook"],
    image: "", github: "", demo: "", placeholder: true
  },
  {
    title: "Sample Security Exercise",
    category: "Cybersecurity Projects",
    description: "Placeholder: describe a security exercise or study project you completed.",
    tech: ["Web Application Security"],
    image: "", github: "", demo: "", placeholder: true
  }
];

const EXPLORING = [
  { title: "Machine Learning Algorithms", text: "Studying how common algorithms learn from data and how to evaluate them." },
  { title: "AI Model Development", text: "Experimenting with building, training and testing models." },
  { title: "Backend System Architecture", text: "Learning how to structure scalable and maintainable server-side systems." },
  { title: "Cybersecurity & Ethical Hacking", text: "Building a foundation in how attacks work so I can design better defenses." },
  { title: "Secure API Development", text: "Practicing authentication, authorization and input validation in REST APIs." },
  { title: "AI-powered Applications", text: "Exploring how to bring AI features into practical, useful apps." }
];

/* All placeholders: replace with your real details, or delete items you don't have. */
const EDUCATION = [
  { group: "Education", items: [
    { title: "Your Degree Program", meta: "Your School · Year – Year", text: "Add relevant coursework or focus areas." } ] },
  { group: "Academic Projects", items: [
    { title: "Add a project title", meta: "Course or subject", text: "One line about what you built." } ] },
  { group: "Certifications", items: [
    { title: "Add a certification", meta: "Issuer · Year", text: "Only add certifications you have earned." } ] },
  { group: "Technical Workshops", items: [
    { title: "Add a workshop or seminar", meta: "Organizer · Year", text: "What you learned." } ] },
  { group: "Organizations", items: [
    { title: "Add an organization", meta: "Role · Year", text: "What you do there." } ] },
  { group: "Achievements", items: [
    { title: "Add an achievement", meta: "Year", text: "A short description." } ] }
];
