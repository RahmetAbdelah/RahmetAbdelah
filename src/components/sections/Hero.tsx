import { ArrowDownRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-grid">
        <div className="hero-copy">
          <h1>
            Rahmet
            <br />
            Abdela
          </h1>
          <p className="hero-headline">Software Engineering Student &amp; Full-Stack Developer</p>
          <p className="hero-intro">
            I build web and mobile applications, working across frontend, backend, and database technologies.
          </p>
          <p className="hero-mcp-command" aria-label="Unicorn Studio MCP command">
            <code>codex mcp add unicorn-studio --url https://mcp.unicorn.studio/mcp</code>
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              View projects <ArrowDownRight size={17} />
            </a>
            <a className="button button-secondary" href="#contact">Contact</a>
          </div>
        </div>
      </div>
    </section>
  );
}
