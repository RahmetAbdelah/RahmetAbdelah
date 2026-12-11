export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-identity">
        <strong>Rahmet Abdela</strong>
        <span>Software Engineer</span>
      </div>
      <div className="footer-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>
      <p>© {new Date().getFullYear()} Rahmet Abdela</p>
    </footer>
  );
}
