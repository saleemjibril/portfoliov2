const socials = [
  { label: "Github", url: "https://www.github.com/saleemjibril/" },
  { label: "Linkedin", url: "https://www.linkedin.com/in/saleemjibril/" },
  { label: "Medium", url: "https://medium.com/@saleemjibril" },
  { label: "Twitter", url: "https://www.twitter.com/saleemjibril/" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__name">
          <h3>Saleem Jibril</h3>
          <p>Software Engineer</p>
        </div>
        <ul className="footer__socials">
          {socials.map((social) => (
            <li key={social.label}>
              <a href={social.url} target="_blank" rel="noreferrer">
                {social.label} <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="footer__bottom">
        <a href="mailto:saleemjibril5@gmail.com">saleemjibril5@gmail.com</a>
        <span>© {new Date().getFullYear()} Saleem Jibril</span>
      </div>
    </footer>
  );
}
