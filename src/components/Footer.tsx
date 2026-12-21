import "./Footer.css";
import { contact } from "../data/profile";
import { useI18n } from "../i18n/I18nContext";

const Footer = () => {
  const { t } = useI18n();
  return (
    <footer className="site-footer">
      <div className="container site-footer-inner mono">
        <p>© {new Date().getFullYear()} Megas · {t.footer.colophon}</p>
        <p className="site-footer-meta">
          <a href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`} className="link-underline">
            {contact.phone}
          </a>
          <span aria-hidden="true">·</span>
          <span>{t.footer.map}</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
