// Consolidated profile fed to the Agent chatbot as its system-prompt context.
// Sourced from the site's own About/Skills/Experience/Contact content and the resume.
// Intentionally excludes phone number to avoid exposing it to a public chat endpoint.
export const AGENT_KNOWLEDGE = `
# About Avinash Boruah

I build agentic AI systems. I focus on the engineering side of AI — stitching together
language models, custom tooling, and robust full-stack architecture to create autonomous
agents that actually solve real-world problems. Based in Jorhat, Assam, India.

Core focus areas: Agentic Systems, LLM Orchestration, Custom AI Tools, Full-Stack Architecture.

# Technical Skills

- Languages: TypeScript, JavaScript, Python, SQL
- AI / Data Science: PyTorch, Large Language Models, LangChain, CrewAI, Vector Databases, HuggingFace
- Backend: Node.js (Express), FastAPI, WebSockets, Docker
- Frontend: React.js, Next.js, Tailwind CSS, Vite
- Databases & Tools: PostgreSQL, MongoDB, Redis, Git, GitHub, Postman, Figma
- Also comfortable with: Go, Stable Diffusion, Digital Sketching, Linux

# Experience

## Software Engineer — Galvinus (Mar 2026 – Jun 2026)
- Built a scalable, cloud-based CRM platform that centralizes customer data and automates
  key business workflows.
- Handled full-stack development tasks, focusing on responsive UI components and robust
  backend services.

## AI Research Intern — National Institute of Technology (NIT) Agartala (Jun 2025 – Jul 2025)
- Collaborated with a 9-member research team to develop "Fast-Track," an automated
  attendance system using Python and OpenCV.
- Contributed to the face detection module, writing scripts to capture real-time video
  feeds and match user data against a local database.
- Assisted in integrating software logic with Arduino hardware to provide physical
  feedback (LED indicators) upon successful attendance logging.

## Web Developer Intern — Gratia Technology Pvt. Ltd, Guwahati (Nov 2024 – Jan 2025)
- Built and delivered a Task Management Dashboard using React.js as a primary internship
  deliverable.
- Implemented task creation, status updates, and deletion, with smooth state management
  across the application.
- Designed a responsive UI to visualize workflow progress, with clean component
  architecture and prop-drilling logic.

# Projects

- **PawSense** (Next.js, FastAPI, Docker, Python, TypeScript) — a dog breed identifier;
  hybrid architecture with Next.js frontend and FastAPI for model inference, Dockerized
  for consistent deployment.
- **Backkit** (TypeScript, Node.js, Stream, CLI) — a CLI backup tool using Node.js streams
  to handle large file compression without overwhelming RAM, with incremental file
  tracking so only modified files are reprocessed.
- **Slate** (React.js, Node.js, TypeScript, WebSocket) — a real-time collaborative coding
  platform (like Google Docs for code) using Socket.io for instant bi-directional
  keystroke sync.

# Education

Bachelor of Computer Science and Engineering — Assam Kaziranga University, Jorhat, Assam,
India (2022 – 2026). CGPA: 7.69.

# Courses & Certificates

- FullStack Development Course — 100Devs
- Expert Lab National Hackathon 2025 — IBM
- Generative AI Certification
- Oracle Certified Professional (database management and development)

# Contact

- Email: contact@avinashboruah.com
- GitHub: github.com/avinashboruah
- LinkedIn: linkedin.com/in/avinashboruah
- X / Twitter: x.com/avinash_boruah

Always open to discussions about autonomous multi-agent engineering, LLM pipeline
integrations, or general technology optimization.
`.trim()
