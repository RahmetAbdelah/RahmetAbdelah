import { ArrowUpRight, Code2, Github, Linkedin, Mail, Phone } from "lucide-react";

const contactLinks = [
  { label: "Email", value: "rahmetmera5@gmail.com", href: "mailto:rahmetmera5@gmail.com", Icon: Mail },
  { label: "Phone", value: "+251 947 349 669", href: "tel:+251947349669", Icon: Phone },
  { label: "GitHub", value: "github.com/RahmetAbdelah", href: "https://github.com/RahmetAbdelah", Icon: Github },
  { label: "LinkedIn", value: "linkedin.com/in/rahmet-abdelah-8273a1322", href: "https://www.linkedin.com/in/rahmet-abdelah-8273a1322", Icon: Linkedin },
  { label: "LeetCode", value: "leetcode.com/u/Rahmet_abdelah", href: "https://leetcode.com/u/Rahmet_abdelah/", Icon: Code2 },
];

export default function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="contact-grid">
        <div className="contact-copy">
          <h2>Contact</h2>
          <p>
            Rahmet is available for software engineering internship opportunities and professional collaborations.
          </p>
        </div>
        <div className="contact-links">
          {contactLinks.map(({ label, value, href, Icon }) => (
            <a
              className="contact-link"
              href={href}
              key={label}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noreferrer" : undefined}
            >
              <Icon size={17} aria-hidden="true" />
              <span className="contact-label">{label}</span>
              <span className="contact-value">{value}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
