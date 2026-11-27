import "./Footer.css";
import { useState } from "react";
import { Link } from "react-router-dom";
import { appRoutes } from "@/routes/app-routes";
import { aboutLinks, lessonLinks, serviceLinks } from "@/routes/navigation-routes";

export function Footer() {
    const [email, setEmail] = useState("");
    const [sent, setSent] = useState(false);
    return (
        <footer className="site-footer">
            <div className="footer-callout">
                <div>
                    <span className="eyebrow">WINTER IS BETTER TOGETHER</span>
                    <h2>Meet us<br />on the <i>mountain.</i></h2>
                </div>
                <form className="newsletter" onSubmit={(event) => {
                    event.preventDefault();
                    localStorage.setItem("snow-school-newsletter", email);
                    setSent(true);
                }}>
                    <label htmlFor="newsletter-email">Notes from the mountain, every once in a while.</label>
                    <div className="newsletter-field">
                        <input id="newsletter-email" type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Your email address" />
                        <button type="submit">{sent ? "Saved on this device ✓" : "Keep me posted ↗"}</button>
                    </div>
                    <small>Season notes, fresh snow and school news. No noise.</small>
                </form>
            </div>
            <div className="footer-main">
                <div className="footer-brand-block">
                    <Link className="brand footer-brand" to={appRoutes.HOME}>
                        <span className="brand-mark" aria-hidden="true">S</span>
                        <span className="brand-name">SNOW<span>SCHOOL</span></span>
                    </Link>
                    <p>Good turns start with good people.<br />Shymbulak, Almaty · Kazakhstan</p>
                </div>
                <div className="footer-link-group"><b>LEARN</b>{lessonLinks.map(([label, to]) => <Link key={to} to={to}>{label}</Link>)}</div>
                <div className="footer-link-group"><b>ON THE MOUNTAIN</b>{serviceLinks.map(([label, to]) => <Link key={to} to={to}>{label}</Link>)}<Link to={appRoutes.CONTACT}>Meeting point</Link></div>
                <div className="footer-link-group"><b>THE SCHOOL</b>{aboutLinks.map(([label, to]) => <Link key={to} to={to}>{label}</Link>)}<a href="mailto:hello@snowschool.kz">hello@snowschool.kz</a></div>
            </div>
            <div className="footer-bottom">
                <span>© Snow School 2026</span>
                <span>Made for the mountain.</span>
                <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram ↗</a>
            </div>
        </footer>
    );
}
