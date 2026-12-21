import "./Contact.css";
import { FaGithub, FaInstagram, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { LuDownload, LuMail } from "react-icons/lu";
import { contact } from "../data/profile";
import { useI18n } from "../i18n/I18nContext";
import SectionHeader from "./SectionHeader";
import { Squiggle } from "./Notes";

const socials = [
  { href: contact.linkedin, label: "LinkedIn", Icon: FaLinkedin },
  { href: contact.github, label: "GitHub", Icon: FaGithub },
  { href: contact.whatsapp, label: "WhatsApp", Icon: FaWhatsapp },
  { href: contact.instagram, label: "Instagram", Icon: FaInstagram },
];

const Contact = () => {
  const { t } = useI18n();
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title" data-scene="contact">
      <div className="container">
        <SectionHeader id="contact" label={t.contact.label} title={t.contact.title} intro={t.contact.text} />
        <div className="contact-body">
          <a href={`mailto:${contact.email}`} className="contact-email" data-reveal>
            <LuMail aria-hidden="true" />
            {contact.email}
            <Squiggle className="contact-squiggle" />
          </a>

          <div className="contact-row" data-reveal data-reveal-delay="0.1">
            <a href={contact.cv} className="btn" download>
              <LuDownload aria-hidden="true" /> {t.contact.cv}
              <span className="contact-cv-meta">{t.contact.cvMeta}</span>
            </a>
            <ul className="contact-socials">
              {socials.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noreferrer" className="mono">
                    <Icon size={18} aria-hidden="true" />
                    {label}
                    <span className="sr-only"> {t.a11y.opensInNewTab}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
