// Pied de page avec vague pastel en SVG et mention de l'établissement
function Footer() {
  return (
    <div className="footer-wrapper">
      <svg
        className="footer-wave"
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0,32 C240,64 480,0 720,28 C960,56 1200,4 1440,32 L1440,60 L0,60 Z" />
      </svg>
      <footer className="footer">
        <p>© 2026 SkillUp — Institut International de Technologie. Tous droits réservés.</p>
      </footer>
    </div>
  );
}

export default Footer;
