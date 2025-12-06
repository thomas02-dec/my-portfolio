import Link from "next/link"

const Projects = () => {
  const projects = [
    {
      title: "E-Commerce Platform",
      description:
        "A full-stack e-commerce solution with product catalog, shopping cart, and secure payment integration.",
      technologies: ["Next.js", "Node.js", "MongoDB", "Stripe"],
      link: "#",
    },
    {
      title: "Task Management App",
      description:
        "Real-time collaborative task management application with user authentication and team workspace features.",
      technologies: ["React", "Express.js", "MySQL", "Socket.io"],
      link: "#",
    },
    {
      title: "Blog Platform",
      description:
        "Markdown-based blog platform with SEO optimization, analytics, and admin dashboard for content management.",
      technologies: ["Next.js", "PostgreSQL", "Tailwind CSS", "Vercel"],
      link: "#",
    },
    {
      title: "Weather Dashboard",
      description: "Interactive weather dashboard with real-time data, location search, and detailed forecasts.",
      technologies: ["React", "API Integration", "Tailwind CSS", "JavaScript"],
      link: "#",
    },
    {
      title: "Chat Application",
      description: "Real-time messaging application with user profiles, group chats, and message persistence.",
      technologies: ["Node.js", "React", "MongoDB", "WebSocket"],
      link: "#",
    },
    {
      title: "Portfolio Website",
      description: "Modern, responsive portfolio website showcasing projects and skills with smooth animations.",
      technologies: ["Next.js", "Tailwind CSS", "TypeScript", "Framer Motion"],
      link: "#",
    },
  ]

  return (
    <section id="projects" className="section-container border-t border-border">
      <div className="space-y-4 mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground flex items-center gap-3">
          <span className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary text-xl">
            🚀
          </span>
          Featured Projects
        </h2>
        <div className="w-12 h-1 bg-primary rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <div
            key={index}
            className="group bg-card border border-border rounded-lg p-6 hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/10"
          >
            <h3 className="text-lg font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
              {project.title}
            </h3>
            <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{project.description}</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {project.technologies.map((tech) => (
                <span key={tech} className="text-xs px-2 py-1 bg-secondary text-secondary-foreground rounded">
                  {tech}
                </span>
              ))}
            </div>
            <Link
              href={project.link}
              className="inline-flex items-center gap-2 text-primary text-sm font-medium hover:gap-3 transition-all"
            >
              View Project →
            </Link>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects
