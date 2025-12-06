import Link from "next/link"

const Hero = () => {
  return (
    <section className="pt-32 pb-16 md:pt-48 md:pb-24 section-container">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="space-y-2">
            <p className="text-primary font-semibold text-sm tracking-widest">WELCOME TO MY PORTFOLIO</p>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">Thomas Cheeda</h1>
            <p className="text-xl text-primary md:text-2xl font-light">Full-Stack Developer & BTech Student</p>
          </div>

          <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl">
            I'm a passionate full-stack developer pursuing B.Tech in Information Technology with specialization in
            Computer Science Engineering from Chandigarh University. I love building scalable web applications and
            solving complex problems with elegant code.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <Link
              href="#projects"
              className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity font-medium"
            >
              View My Work
            </Link>
            <Link
              href="#contact"
              className="px-6 py-3 border border-border text-foreground rounded-lg hover:bg-secondary transition-colors font-medium"
            >
              Get In Touch
            </Link>
          </div>
        </div>

        <div className="hidden md:flex items-center justify-center">
          <div className="relative w-72 h-72">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent rounded-2xl blur-3xl"></div>
            <div className="relative w-full h-full bg-card rounded-2xl border border-border flex items-center justify-center">
              <div className="text-center space-y-2">
                <div className="text-6xl">👨‍💻</div>
                <p className="text-sm text-muted-foreground">Full-Stack Developer</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
