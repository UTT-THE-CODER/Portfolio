
import React, { useEffect, useState } from "react";
import "./Navbar.css";

const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Work", href: "#work" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 30);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        document.body.style.overflow = menuOpen ? "hidden" : "";

        return () => {
            document.body.style.overflow = "";
        };
    }, [menuOpen]);

    const closeMenu = () => setMenuOpen(false);

    return (
        <header className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
            <nav className="navbar__inner" aria-label="Main navigation">
                {/* Logo */}
                <a href="#home" className="navbar__logo" onClick={closeMenu}>
                    UL<span>.</span>
                </a>

                {/* Desktop navigation */}
                <div className="navbar__links">
                    {navLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            className="navbar__link"
                        >
                            {link.label}
                        </a>
                    ))}
                </div>

                {/* Availability */}
                <a href="mailto:lawaniauttkarsh@gmail.com" className="navbar__availability">
                    <span className="availability__dot" />
                    <span>Available for opportunities</span>
                </a>

                {/* Mobile menu button */}
                <button
                    className={`navbar__toggle ${menuOpen ? "is-open" : ""}`}
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label={menuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={menuOpen}
                    aria-controls="mobile-navigation"
                >
                    <span />
                    <span />
                </button>
            </nav>

            {/* Mobile navigation */}
            <div
                id="mobile-navigation"
                className={`navbar__mobile ${menuOpen ? "navbar__mobile--open" : ""}`}
                aria-hidden={!menuOpen}
            >
                <div className="navbar__mobile-links">
                    {navLinks.map((link, index) => (
                        <a
                            key={link.label}
                            href={link.href}
                            onClick={closeMenu}
                            style={{ "--index": index }}
                            tabIndex={menuOpen ? 0 : -1}
                        >
                            <span className="mobile-link__number">
                                0{index + 1}
                            </span>
                            {link.label}
                            <span className="mobile-link__arrow">↗</span>
                        </a>
                    ))}
                </div>

                <p className="navbar__mobile-footer">
                    UTTKARSH LAWANIA — PORTFOLIO © 2026
                </p>
            </div>
        </header>
    );
}
