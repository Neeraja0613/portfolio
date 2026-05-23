import FadeIn from '../components/FadeIn'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'

const projects = [
  {
    title: 'LiveTech — AI Tools Discovery Platform',
    description: 'A real-time AI tools discovery platform that automatically fetches the latest AI product launches from Product Hunt, streams them through a Kafka pipeline, and displays them on a live-updating dashboard with search, filtering, and bookmarking.',
    tech: ['React 19', 'Kafka', 'Node.js', 'Python', 'Supabase', 'Tailwind CSS'],
    github: 'https://github.com/Neeraja0613/Live-Tech',
    live: 'https://live-tech13.onrender.com',
    emoji: '🚀',
  },
  {
    title: 'Expense Reimbursement System',
    description: 'A Power Platform solution that automates employee expense submission, approval workflows, and tracking using SharePoint lists, Power Automate flows, and Outlook notifications — reducing manual effort and ensuring full transparency.',
    tech: ['SharePoint', 'Power Automate', 'Outlook', 'Excel'],
    github: 'https://github.com/Neeraja0613/My_Projects/tree/main/Expense_Reimbursement',
    live: '',
    emoji: '⚙️',
  },
  {
    title: 'Sales Performance Power BI Dashboard',
    description: 'An interactive Power BI dashboard tracking sales KPIs, regional performance, product-level trends, and month-over-month comparisons — designed for business stakeholders to explore data without needing technical skills.',
    tech: ['Power BI', 'DAX', 'Power Query', 'Excel'],
    github: '',
    live: '',
    emoji: '📊',
  },
  {
    title: 'E-Commerce Data Lakehouse',
    description: 'An end-to-end data lakehouse pipeline that processes e-commerce data using both batch and streaming ingestion, built on Delta Lake with S3-compatible storage via MinIO and containerized with Docker.',
    tech: ['Apache Spark', 'Delta Lake', 'PySpark', 'Docker', 'MinIO', 'Python'],
    github: 'https://github.com/Neeraja0613/ecommerce-lakehouse',
    live: '',
    emoji: '🏗️',
  },
  {
    title: 'Real-Time Anomaly Detection Pipeline',
    description: 'A fully containerized real-time pipeline that streams event data through Kafka, detects anomalies using statistical logic in Python, stores results in PostgreSQL, and visualizes them on a live Streamlit dashboard.',
    tech: ['Kafka', 'Python', 'PostgreSQL', 'Streamlit', 'Docker', 'Zookeeper'],
    github: 'https://github.com/Neeraja0613/realtime-anomaly-pipeline',
    live: '',
    emoji: '📡',
  },
  {
    title: 'Data Quality Framework',
    description: 'A configurable data validation framework that applies rule-based checks on datasets using Pandas and PyYAML-defined configs, generating detailed JSON reports showing pass/fail results per rule.',
    tech: ['Python', 'Pandas', 'PyYAML'],
    github: 'https://github.com/Neeraja0613/data_quality_framework',
    live: '',
    emoji: '✅',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
      <FadeIn>
        <h2 className="text-3xl font-bold text-white mb-4 text-center" style={{ fontFamily: 'Sora, sans-serif' }}>
          Projects
        </h2>
        <p className="text-gray-500 text-center mb-12 max-w-xl mx-auto">
          Real pipelines, dashboards, and platforms — built with production-grade tools.
        </p>
      </FadeIn>
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project, i) => (
          <FadeIn key={project.title} delay={i * 0.12}>
            <div className="flex flex-col h-full p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-500/40 transition-all duration-300 hover:-translate-y-1">
              <div className="text-3xl mb-3">{project.emoji}</div>
              <h3 className="text-white font-semibold text-lg mb-2">{project.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed flex-1 mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-5">
                {project.tech.map(t => (
                  <span key={t} className="text-xs px-3 py-1 bg-purple-600/20 text-purple-300 rounded-full border border-purple-600/30">
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex gap-4">
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors">
                    <FaGithub /> GitHub
                  </a>
                )}
                {project.live && (
                  <a href={project.live} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-gray-400 hover:text-purple-400 transition-colors">
                    <FaExternalLinkAlt /> Live Demo
                  </a>
                )}
                {!project.github && !project.live && (
                  <span className="text-xs text-gray-600 italic">No public link available</span>
                )}
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}