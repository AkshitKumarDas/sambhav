import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <div style={styles.inner}>
        <div style={styles.brandBlock}>
          <p style={styles.brand}>Sambhav</p>
          <p style={styles.tagline}>Prevention-first Digital Protection</p>
        </div>

        <nav style={styles.links} aria-label="Footer links">
          <Link to="/privacy" style={styles.link}>
            Privacy
          </Link>
          <Link to="/terms" style={styles.link}>
            Terms
          </Link>
          <Link to="/contact" style={styles.link}>
            Contact
          </Link>
        </nav>

        <div style={styles.meta}>
          <p style={styles.copy}>© 2026 Sambhav Academic Prototype</p>
          <p style={styles.stack}>Built with React, Node.js, Express & SQLite</p>
        </div>
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    borderTop: "1px solid var(--border)",
    backgroundColor: "var(--surface)",
    color: "var(--text-primary)",
    width: "100%",
  },
  inner: {
    width: "100%",
    maxWidth: "1240px",
    margin: "0 auto",
    padding: "20px",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "14px",
    alignItems: "start",
  },
  brandBlock: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },
  brand: {
    margin: 0,
    color: "var(--text-primary)",
    fontFamily: '"Playfair Display", serif',
    fontSize: "1.1rem",
    fontWeight: 600,
  },
  tagline: {
    margin: 0,
    color: "var(--text-secondary)",
    fontSize: "0.9rem",
  },
  links: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px 14px",
    alignItems: "center",
  },
  link: {
    color: "var(--text-primary)",
    textDecoration: "none",
    fontWeight: 500,
    fontSize: "0.9rem",
  },
  meta: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
    textAlign: "left",
  },
  copy: {
    margin: 0,
    color: "var(--text-secondary)",
    fontSize: "0.85rem",
  },
  stack: {
    margin: 0,
    color: "var(--text-secondary)",
    fontSize: "0.85rem",
  },
};

export default Footer;
