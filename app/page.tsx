const links = [
  {
    name: "Instagram",
    handle: "@eo.shyn",
    href: "https://www.instagram.com/eo.shyn/",
    mark: "IG",
    className: "instagram",
  },
  {
    name: "GitHub",
    handle: "Seohyeon-Min",
    href: "https://github.com/Seohyeon-Min",
    mark: "GH",
    className: "github",
  },
  {
    name: "LinkedIn",
    handle: "Seohyeon Min",
    href: "https://www.linkedin.com/in/seohyeon-min-781362250/",
    mark: "in",
    className: "linkedin",
  },
  {
    name: "Portfolio",
    handle: "Explore my work",
    href: "https://seohyeon-min.github.io/my_portfolio/",
    mark: "PF",
    className: "portfolio",
  },
];

export default function Home() {
  return (
    <main className="page-shell">
      <section className="profile" aria-labelledby="profile-name">
        <div className="avatar" aria-hidden="true">
          SM
        </div>
        <p className="eyebrow">MY LINKS</p>
        <h1 id="profile-name">Seohyeon Min</h1>
        <p className="intro">Hi! Welcome to my little corner of the web.</p>

        <nav className="link-list" aria-label="소셜 미디어 링크">
          {links.map((link) => (
            <a
              className="link-card"
              href={link.href}
              key={link.name}
              target="_blank"
              rel="noreferrer"
              aria-label={`${link.name} 새 창에서 열기`}
            >
              <span className={`social-mark ${link.className}`} aria-hidden="true">
                {link.mark}
              </span>
              <span className="link-copy">
                <strong>{link.name}</strong>
                <small>{link.handle}</small>
              </span>
              <span className="arrow" aria-hidden="true">↗</span>
            </a>
          ))}
        </nav>

        <footer>© {new Date().getFullYear()} Seohyeon Min</footer>
      </section>
    </main>
  );
}
