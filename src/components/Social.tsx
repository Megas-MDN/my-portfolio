import "./Social.css";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";

const links = [
  { href: "https://github.com/Megas-MDN", label: "GitHub", Icon: FaGithub, className: "github" },
  {
    href: "https://www.linkedin.com/in/melquisedeque-megas-do-nascimento/",
    label: "LinkedIn",
    Icon: FaLinkedin,
    className: "linkedin",
  },
  { href: "https://www.instagram.com/megasdev/", label: "Instagram", Icon: FaInstagram, className: "instagram" },
];

function Social() {
  return (
    <div className="contact-me">
      <a href="mailto:mdn.melqui@gmail.com" className="contact-email">
        mdn.melqui@gmail.com
      </a>
      <div className="social">
        {links.map(({ href, label, Icon, className }) => (
          <a key={label} href={href} className={`link-${className}`} rel="noreferrer" target="_blank" aria-label={label}>
            <Icon size={30} style={{ marginRight: "2rem" }} className={className} aria-hidden="true" />
          </a>
        ))}
      </div>
    </div>
  );
}

export default Social;
