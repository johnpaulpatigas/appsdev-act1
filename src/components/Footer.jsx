// src/components/Footer.jsx
function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer>
      <p>&copy; {currentYear} John Paul Patigas. All rights reserved.</p>
    </footer>
  );
}

export default Footer;
