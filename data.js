/* ==========================================================
   EDIT YOUR CONTENT HERE. You rarely need to touch the other files.
   Anything marked "placeholder" is sample text: replace it with your own.
   ========================================================== */

const PROFILE = {
  name: "Marvin E. Larosa",                        // placeholder
  tagline: "Building intelligent systems, one solution at a time.",
  roles: ["Backend Developer", "AI & Machine Learning Enthusiast", "Cybersecurity Explorer"],
  intro: "I’m interested in backend architecture, AI-assisted programming, machine learning and cybersecurity. I like building things that work reliably and understanding why they work.",
  photo: "image/MYSELF.jpeg",
  cyberPhoto: "image/CYBERSELF.jpeg",
  available: true,
  availabilityText: "Available for opportunities",
  email: "marvinlarosa28@gmail.com",                 // placeholder
  github: "https://github.com/Mabinnnn",    // placeholder
  facebook: "https://www.facebook.com/Mabin",          // optional: full profile URL, leave "" to hide
  facebookName: "Mabin",
  linkedin: "",                                     // optional: full URL, leave "" to hide
  resume: "",                                       // optional: for example "resume.pdf", leave "" to hide the button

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
    "Database Management"
  ],
  "AI & Machine Learning": [
    "Python for AI and ML", "NumPy", "Pandas", "Matplotlib","scikit-learn",
    "Data Analysis", "Machine Learning Fundamentals", "AI-assisted Development"
  ],
  "Tools & Technologies": [
    "Git and GitHub", "VS Code", "Jupyter Notebook", "Postman", "MySQL", "MongoDB"
  ]
};

/* Leave github/demo as "" to hide that button. Use a project-relative image path like "image/sorsu.png". */
const PROJECTS = [
    {
  title: "Task Manager REST API",
  category: "Backend Development",
  description: "Built a RESTful API with Node.js and Express for creating, reading, updating, and deleting tasks. Implemented input validation, query-string filtering, consistent JSON error responses, and correct HTTP status codes (201, 204, 400, 404), plus custom middleware for request logging and error handling. Tested the endpoints locally with PowerShell and the browser. Learned how Express routing and middleware work together and how to design predictable API endpoints. Next steps: add a database, authentication, and automated tests.",
  tech: ["Node.js", "Express.js", "REST API", "JSON"],
  image: "image/task_manager_rest_api_overview.png", github: "https://github.com/Mabinnnn/Sample-API", demo: "", placeholder: false
  },
  {
  title: "Customer Churn Prediction",
  category: "AI & Machine Learning",
  description: "Trained a random forest classifier on a synthetic dataset of 500 telecom customers to predict churn from tenure, monthly charges, support calls, and contract type. The model reached 80% accuracy but only 0.60 ROC-AUC. With just 20% of customers churning, accuracy alone was misleading, which showed why ROC-AUC is the better metric for imbalanced data. Next steps: more data, class weighting, and a logistic regression baseline for comparison.",
  tech: ["Python", "pandas", "scikit-learn", "Matplotlib", "Jupyter"],
  image: "image/churn_summary.png", github: "", demo: "", placeholder: false
  },
  {
    title: "Titanic Survival Analysis",
    category: "Data Science",
    description: "Explored the Titanic passenger dataset to find which factors were linked to survival. Cleaned missing ages and compared survival rates by sex, ticket class, and age group. Women survived at about 74% versus 19% for men, and first class at about 63% versus 24% for third class.",
    tech: ["Pandas", "Matplotlib", "Jupyter Notebook"],
    image: "image/titanic_results.png", github: "", demo: "", placeholder: false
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
    { title: "Your Degree Program", meta: "Sorsogon State University – Bulan Campus · 4th Year Student", text: "Learning AI concepts and applications, focusing on machine learning and data analysis." } ] },
  { group: "Certifications", items: [
    { title: "Your Solo Learn Course Name", meta: "Solo Learn · May 2025", text: "Certificate of completion. Verify at https://www.sololearn.com/certificates/CC-64MFVX6P" } ] },
  { group: "Organizations", items: [
    { title: "SorSU-BC CRCYC (College Red Cross Youth Council)", meta: "Active Member · 2023-2027", text: "Volunteered in community service initiatives and organized fundraising events." } ] }

];
