const YEAR = new Date().getFullYear();

const Footer = () => {
  return (
    <footer className="py-6 text-center bg-[var(--color-darker-bg)] text-[var(--color-text-light)]">
      <p>&copy; {YEAR} Hasibe Nida Akdoğan. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
