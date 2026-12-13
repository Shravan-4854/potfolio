// All editable content lives here. Facts come from the resume.

export const profile = {
  name: 'Shravan Kalel',
  headline: 'Java & Backend Developer',
  location: 'Pune, Maharashtra, India',
  intro:
    "I build REST APIs with Java, Spring Boot, and PostgreSQL. I'm studying Computer Science at Indira College of Commerce and Science in Pune and looking for an entry-level Software Developer, Java Developer, or Backend Developer role. My main project is an e-commerce backend with JWT-secured, role-based access. I've also built a resume analyzer that connects Spring Boot to a Flask service, an expense tracker, and a voice assistant.",
  email: 'shravankalel2005@gmail.com',
  github: 'https://github.com/Shravan-4854',
  linkedin: 'https://www.linkedin.com/in/shravan-kalel',
  resume: 'Shravan_Kalel_Resume.pdf', // file lives in /public
}

// Add { label: 'View code', url: '...' } to `links` only when you have the exact repo or demo URL.
export const featured = {
  title: 'E-Commerce Backend System',
  summary:
    'A layered Spring Boot backend for an online store, with 15+ REST endpoints and a PostgreSQL database.',
  supports: ['Product catalog', 'Shopping cart', 'Order processing', 'User accounts'],
  decisionTitle: 'Engineering decision: role-based access with Spring Security and JWT',
  decision:
    'I used Spring Security and JWT for authentication and role-based authorization, so what a user can do at each endpoint depends on their role. I also added centralized exception handling and input validation.',
  performance:
    'Query work: indexing and efficient entity mapping in Hibernate/JPA cut average API response time by about 35%.',
  diagramLabel: 'Architecture: request path through the layers',
  diagram: ['Controller (REST endpoints)', 'Service (business logic)', 'Repository (Hibernate/JPA)', 'PostgreSQL'],
  stack: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'Hibernate/JPA', 'PostgreSQL', 'REST APIs'],
  links: [],
}

export const projects = [
  {
    title: 'AI Resume Analyzer',
    summary:
      'A web app that evaluates a resume against a job description using Generative AI and prompt engineering, then produces an ATS score and a PDF report.',
    detail:
      'Spring Boot REST APIs handle secure file upload and report generation, and bridge to a Python/Flask service that parses the resume, extracts skills, and scores it.',
    flowLabel: 'How a resume moves through the system',
    flow: ['Resume + job description', 'Spring Boot API (upload)', 'Flask service (parse, skills, ATS score)', 'PDF report'],
    stack: ['Java', 'Spring Boot', 'Python', 'Flask', 'Generative AI API', 'Prompt engineering', 'PostgreSQL'],
    links: [],
  },
  {
    title: 'Smart Expense Tracker',
    summary:
      'A personal finance app where users record income and expenses, track monthly budgets, and review spending trends.',
    detail:
      'Transactions are categorized automatically, and REST APIs for financial records feed a dashboard with chart-based spending trends.',
    flowLabel: 'How a user tracks money',
    flow: ['Add income or expense', 'Automatic categorization', 'Monthly budget tracking', 'Spending-trend dashboard'],
    stack: ['Java', 'Spring Boot', 'PostgreSQL', 'REST APIs', 'HTML', 'CSS', 'JavaScript'],
    links: [],
  },
  {
    title: 'Voice-Controlled AI Assistant',
    summary:
      'A Flask web app for hands-free voice commands such as web search, date and time, jokes, and system actions.',
    detail:
      'SpeechRecognition turns speech into text, a Flask route runs the matching command, and pyttsx3 speaks the reply.',
    flowLabel: 'How a spoken command is handled',
    flow: ['Spoken command', 'Speech-to-text (SpeechRecognition)', 'Flask route runs the action', 'Spoken reply (pyttsx3)'],
    stack: ['Python', 'Flask', 'SpeechRecognition', 'pyttsx3', 'HTML', 'CSS'],
    links: [{ label: 'View project on GitHub', url: 'https://github.com/Shravan-4854/AI_Assistant_Project' }],
  },
  {
    title: 'WhatsApp Message Scheduler',
    summary:
      'A Flask web app for scheduling WhatsApp messages to be sent automatically at a chosen date and time through the Twilio WhatsApp API.',
    detail:
      'The app validates recipient details and prevents past scheduling times, then calculates the delay before sending the message through Twilio.',
    flowLabel: 'How a scheduled message is sent',
    flow: ['Enter recipient and message', 'Choose a future date and time', 'Flask validates the schedule', 'Twilio sends the message'],
    stack: ['Python', 'Flask', 'Twilio WhatsApp API', 'HTML', 'CSS'],
    links: [{ label: 'View project on GitHub', url: 'https://github.com/Shravan-4854/Whatsapp-message-scheduler' }],
  },
]

export const skills = [
  { group: 'Backend development', items: ['Java', 'Spring Boot', 'REST APIs', 'Spring Security', 'JWT', 'Hibernate/JPA', 'Python', 'Flask', 'Generative AI APIs'] },
  { group: 'Databases', items: ['PostgreSQL', 'MySQL'] },
  { group: 'Programming fundamentals', items: ['OOPS', 'Data Structures & Algorithms', 'DBMS', 'Operating Systems', 'HTML', 'CSS', 'JavaScript'] },
  { group: 'Tools', items: ['Git', 'Postman', 'VS Code', 'Eclipse', 'Claude'] },
]

export const education = [
  { title: 'B.Sc. Computer Science', place: 'Indira College of Commerce and Science, Pune, Maharashtra', years: '2023–2026 (Expected)' },
  { title: '12th Standard, Maharashtra State Board', place: 'Yashavantrao Chavan Institute of Science, Satara, Maharashtra', years: '2021–2023' },
]

export const certifications = ['Introduction to Generative AI', 'Java Programming', 'Python Programming']

// Set published: true after you push the repo to GitHub. The "View code" button then appears.
export const aiProjects = [
  {
    title: 'Document Q&A with RAG',
    repo: 'document-qa-rag',
    published: false,
    summary:
      'A Flask API that answers questions about your own .txt and .md files. It splits them into chunks, finds the most relevant ones, and returns them with their source files.',
    detail:
      'Retrieval uses TF-IDF and cosine similarity from scikit-learn. If an Anthropic API key is set, the retrieved passages go to Claude to write the answer. Without a key, the API returns the top passages.',
    stack: ['Python', 'Flask', 'scikit-learn', 'Claude'],
  },
  {
    title: 'Support Ticket Classifier API',
    repo: 'support-ticket-classifier',
    published: false,
    summary:
      'A Flask REST API that sorts a support message into billing, technical, or account, and returns the category with a confidence score.',
    detail:
      'A scikit-learn pipeline (TF-IDF and logistic regression) is trained from a CSV file with text and label columns, saved with joblib, and loaded when the API starts.',
    stack: ['Python', 'Flask', 'scikit-learn'],
  },
]
