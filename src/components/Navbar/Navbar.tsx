"use client";

import Link from "next/link";
import "./Navbar.css";
import { useState } from "react";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="navbar">
      <Link href={"/"} className="logo" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
        Tech<span>Solution</span>
      </Link>

      <div className="menu" onClick={() => setOpen(!open)}>
        ☰
      </div>

      <nav className={open ? "nav active" : "nav"}>
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className={pathname === "/" ? "active" : ""}
        >
          Home
        </Link>

        <Link
          href="/about"
          onClick={() => setOpen(false)}
          className={pathname === "/about" ? "active" : ""}
        >
          About
        </Link>

        <Link
          href="/pages"
          onClick={() => setOpen(false)}
          className={pathname === "/pages" ? "active" : ""}
        >
          Pages
        </Link>

        <Link
          href="/services"
          onClick={() => setOpen(false)}
          className={pathname === "/services" ? "active" : ""}
        >
          Services
        </Link>

        <Link
          href="/contact"
          onClick={() => setOpen(false)}
          className={pathname === "/contact" ? "active" : ""}
        >
          Contact
        </Link>
      </nav>

      <Link href="/contact">
        <button className="cta">Let's Talk</button>
      </Link>
    </header>
  );
};

export default Navbar;