interface SkillArea {
  title: string;
  description: string;
  skills: readonly string[];
  projectId: string | null;
}

export const skills = [
  {
    "title": "IA y datos",
    "description": "Diseño flujos de consulta documental y valido las respuestas de los modelos.",
    "skills": [
      "OpenAI / LLM SDKs",
      "RAG y pgvector",
      "Zod / Pydantic",
      "LangGraph",
      "Evaluación de respuestas"
    ],
    "projectId": null
  },
  {
    "title": "Backend y arquitectura",
    "description": "Construyo APIs y modelo los datos que sostienen el producto.",
    "skills": [
      "Node.js / NestJS",
      "Python / FastAPI",
      "PostgreSQL / Prisma",
      "Supabase",
      "REST APIs"
    ],
    "projectId": "proj-3"
  },
  {
    "title": "Frontend",
    "description": "Construyo interfaces responsivas y visualizaciones interactivas.",
    "skills": [
      "TypeScript / JavaScript",
      "React / Next.js",
      "Tailwind CSS",
      "HTML5 / CSS3"
    ],
    "projectId": "proj-2"
  },
  {
    "title": "Infraestructura y seguridad",
    "description": "Contenerizo servicios y automatizo su despliegue.",
    "skills": [
      "Docker",
      "Linux",
      "Cloudflare Zero Trust",
      "GitHub Actions / CI/CD",
      "Git"
    ],
    "projectId": "proj-1"
  }
] satisfies readonly SkillArea[];
