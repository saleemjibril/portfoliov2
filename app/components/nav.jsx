import Image from "next/image";
import Link from "next/link";
import ThemeToggle from "./themeToggle";

export default function Nav({ onInk = false }) {
  return (
    <nav className={`nav${onInk ? " nav--on-ink" : ""}`}>
      <Link href="/" className="nav__logo">
        <Image src="/assets/profile.jpeg" alt="Saleem Jibril" width={28} height={28} />
        <span>sj.work</span>
      </Link>
      <div className="nav__links">
        <Link href="/about" className="nav__link">
          about me
        </Link>
        <Link href="/#projects" className="nav__link">
          projects
        </Link>
        {/* <Link href="/#writing" className="nav__link">
          writing
        </Link> */}
        <Link href="/#contact" className="nav__link">
          contact
        </Link>
        <ThemeToggle />
      </div>
    </nav>
  );
}
