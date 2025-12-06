const About = () => {
  return (
    <section id="about" className="section-container border-t border-border">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 flex items-center gap-3">
            <span className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary text-xl">
              ✦
            </span>
            About
          </h2>
          <div className="w-12 h-1 bg-primary rounded-full mb-8"></div>
        </div>

        <div className="space-y-4 text-muted-foreground">
          <p className="leading-relaxed">
            I'm currently in my final year of B.Tech in Information Technology, Computer Science Engineering at
            Chandigarh University. My journey in tech started with a curiosity for solving problems, and it has evolved
            into a passion for building full-stack applications that make a difference.
          </p>

          <p className="leading-relaxed">
            With expertise spanning both frontend and backend technologies, I enjoy the entire development
            lifecycle—from designing intuitive user interfaces to architecting robust server-side solutions. I'm
            particularly interested in creating scalable, maintainable code and staying updated with the latest industry
            trends.
          </p>

          <p className="leading-relaxed">
            When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, or
            learning about system design. I'm always eager to collaborate and tackle challenging problems.
          </p>

          <div className="pt-6 space-y-3">
            <p className="text-sm text-foreground font-semibold">Education</p>
            <p className="text-foreground">B.Tech in Information Technology - CSE</p>
            <p className="text-sm text-muted-foreground">Chandigarh University (Final Year)</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
