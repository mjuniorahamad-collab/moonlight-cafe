import Link from "next/link";

const LINKS = [
  ["/", "Home"],
  ["/menu", "Menu"],
  ["/celebrations", "Celebrations"],
  ["/gallery", "Gallery"],
  ["/about", "About"],
  ["/contact", "Contact"],
];

export default function TopNav() {
  return (
    <header className="topnav noprint">
      <Link href="/" className="brand">
        <span className="brand-moon" aria-hidden="true">🌙</span>
        <span>
          Ajay <b>Moonlit</b>
        </span>
      </Link>
      <nav className="navrow">
        {LINKS.map(([href, t]) => (
          <Link key={href} href={href}>
            {t}
          </Link>
        ))}
      </nav>
    </header>
  );
}
