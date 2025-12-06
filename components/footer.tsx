const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-card py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-foreground font-semibold mb-3">Thomas Cheeda</h3>
            <p className="text-sm text-muted-foreground">Full-Stack Developer & BTech Student</p>
          </div>

          <div>
            <h3 className="text-foreground font-semibold mb-3">Quick Links</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#about" className="hover:text-foreground transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#skills" className="hover:text-foreground transition-colors">
                  Skills
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-foreground transition-colors">
                  Projects
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-foreground transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-foreground font-semibold mb-3">Contact</h3>
            <p className="text-sm text-muted-foreground">
              <a href="mailto:thomas@example.com" className="hover:text-foreground transition-colors">
                thomas@example.com
              </a>
            </p>
          </div>
        </div>

        <div className="border-t border-border pt-8">
          <p className="text-center text-sm text-muted-foreground">
            © {currentYear} Thomas Cheeda. All rights reserved. | Crafted with passion
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
