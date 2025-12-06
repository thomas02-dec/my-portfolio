const Skills = () => {
  const skillCategories = [
    {
      category: "Frontend",
      skills: ["React", "Next.js", "Tailwind CSS", "HTML/CSS", "JavaScript"],
    },
    {
      category: "Backend",
      skills: ["Node.js", "Java", "Express.js", "REST APIs", "Authentication"],
    },
    {
      category: "Databases",
      skills: ["MySQL", "MongoDB", "PostgreSQL", "Database Design", "Query Optimization"],
    },
    {
      category: "Tools & Platforms",
      skills: ["Git/GitHub", "VSCode", "Postman", "NPM", "Vercel"],
    },
  ]

  return (
    <section id="skills" className="section-container border-t border-border">
      <div className="space-y-4 mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground flex items-center gap-3">
          <span className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary text-xl">
            ⚡
          </span>
          Skills & Expertise
        </h2>
        <div className="w-12 h-1 bg-primary rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {skillCategories.map((category) => (
          <div key={category.category} className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground">{category.category}</h3>
            <div className="flex flex-wrap gap-3">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="skill-badge hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills
