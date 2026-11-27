import "./Header.css";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { appRoutes } from "@/routes/app-routes";
import { aboutLinks, lessonLinks, serviceLinks } from "@/routes/navigation-routes";

const primaryLinks = [...lessonLinks, ...serviceLinks, ...aboutLinks.slice(0, 1)];

export function Header() {
    const [open, setOpen] = useState(false);
    const closeMenu = () => setOpen(false);

    return (
        <>
            <div className="announcement-bar">
                <span>SNOW SCHOOL · SHYMBULAK, ALMATY</span>
                <span>Lessons for every first turn — and every one after.</span>
                <Link to={appRoutes.CONTACT}>Plan your day <span aria-hidden="true">↗</span></Link>
            </div>
            <header className="site-header">
                <Link className="brand" to={appRoutes.HOME} aria-label="Snow School home" onClick={closeMenu}>
                    <span className="brand-mark" aria-hidden="true">S</span>
                    <span className="brand-name">SNOW<span>SCHOOL</span></span>
                </Link>
                <nav className="desktop-nav" aria-label="Main navigation">
                    {primaryLinks.map(([label, to]) => (
                        <NavLink key={to} to={to} className={({ isActive }) => isActive ? "active" : ""}>
                            {label}
                        </NavLink>
                    ))}
                </nav>
                <Link className="header-book" to={appRoutes.GROUP}>
                    Book a lesson <span aria-hidden="true">↗</span>
                </Link>
                <button
                    className={`menu-toggle ${open ? "is-open" : ""}`}
                    type="button"
                    onClick={() => setOpen(!open)}
                    aria-label={open ? "Close navigation" : "Open navigation"}
                    aria-expanded={open}
                    aria-controls="mobile-navigation"
                >
                    <span /><span />
                </button>
            </header>
            <nav id="mobile-navigation" className={`mobile-menu ${open ? "is-open" : ""}`} aria-label="Mobile navigation" aria-hidden={!open}>
                <p className="mobile-menu-label">FIND YOUR WAY</p>
                {primaryLinks.map(([label, to], index) => (
                    <NavLink key={to} to={to} onClick={closeMenu} style={{ transitionDelay: `${index * 35}ms` }}>
                        {label}<span aria-hidden="true">↗</span>
                    </NavLink>
                ))}
                <Link className="mobile-contact" to={appRoutes.CONTACT} onClick={closeMenu}>Ask us anything ↗</Link>
            </nav>
        </>
    );
}
