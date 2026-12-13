// Canned Q&A for the "Ask about my work" widget (fully client-side).
const CHATBOT_QUICK_QUESTIONS = [
  "What do you currently do?",
  "What are your core skills?",
  "Tell me about your projects",
  "How much experience do you have?",
  "What's your education?",
  "How can I contact you?"
];

const CHATBOT_QA = [
  { keywords: ["current", "now", "role", "job", "doing", "aispry"],
    answer: "I'm a *Data Analyst Intern* at ^AiSPRY^ (Jun - Nov 2026), analysing business data with `Python` and `SQL` and building `Power BI` KPI dashboards. I'm available to join immediately." },
  { keywords: ["experience", "years", "how long", "background"],
    answer: "Two analytics internships (AiSPRY and Unified Mentor, Feb - Nov 2026) plus *4 portfolio projects* on GitHub." },
  { keywords: ["skill", "tech stack", "technologies", "tools", "stack", "expertise", "good at"],
    answer: "`SQL` (joins, CTEs, window functions), `Python` (Pandas, NumPy, Matplotlib), `Power BI`, `Excel`, plus `Git`, `GitHub`, `Jupyter` and `Jira`." },
  { keywords: ["project", "built", "portfolio", "work sample", "github"],
    answer: "Four projects on GitHub (github.com/AsmitaChauhan95): *IVF Treatment Success Rate Analysis*, *E-commerce Sales & Profit Analysis*, *Employee Attrition Analysis* and *Lead Quality Analysis*. See the Projects section." },
  { keywords: ["education", "degree", "study", "university", "college", "m.com", "commerce"],
    answer: "M.Com and B.Com from ^Jiwaji University^, with certifications in Python for Data Science (IIT Madras), Power BI (AiSPRY) and MySQL (Scaler)." },
  { keywords: ["contact", "email", "phone", "reach", "hire", "linkedin"],
    answer: "Email: asmitachauhan.ju@gmail.com · Phone: +91 8147352253 · LinkedIn: linkedin.com/in/asmita-c-1260b6256. Or use the *Hire Me* button." },
  { keywords: ["unified", "amazon"],
    answer: "At Unified Mentor (Feb - Apr 2026) I built an Amazon Sales Dashboard in `Power BI` and analysed sales data with `Pandas` and `NumPy`." },
  { keywords: ["resume", "cv", "download"],
    answer: "Use the Resume (PDF) button in the header. It opens a builder where you can pick sections and export as PDF or Word." }
];

const CHATBOT_FALLBACK = "I don't have a canned answer for that yet. Try one of the quick questions above, or reach out via the contact details in the footer.";
