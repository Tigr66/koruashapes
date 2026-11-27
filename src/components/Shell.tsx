import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useStore } from "../store";

const shopLinks = [
    ["Snowboards", "/collections/snowboards"],
    ["Splitboards", "/collections/splitboards"],
    ["Apparel", "/collections/apparel"],
];
const exploreLinks = [
    ["Our Story", "/our-story"],
    ["Choosing a Board", "/choosing-a-board"],
    ["Videos", "/videos"],
    ["Tech Talks", "/tech-talks"],
    ["Friends & Family", "/friends-family"],
    ["Demos & Events", "/demos-events"],
];
export function Header() {
    const [open, setOpen] = useState(false);
    const [search, setSearch] = useState(false);
    const [term, setTerm] = useState("");
    const nav = useNavigate();
    const { cartCount } = useStore();
    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        nav(`/search?q=${encodeURIComponent(term)}`);
        setSearch(false);
        setOpen(false);
    };
    return (
        <>
            <div className="announcement">
                Free shipping on boards over €600 <span>·</span> Built to turn
            </div>
            <header className="site-header">
                <Link className="brand" to="/" aria-label="KORUA Shapes home">
                    KORUA<span>SHAPES</span>
                </Link>
                <nav className="desktop-nav">
                    <div className="nav-group">
                        <NavLink to="/collections/snowboards">
                            Boards <span>⌄</span>
                        </NavLink>
                        <div className="nav-dropdown">
                            {shopLinks.map(([label, to]) => (
                                <Link key={to} to={to}>
                                    {label}
                                    <b>↗</b>
                                </Link>
                            ))}
                        </div>
                    </div>
                    <div className="nav-group">
                        <NavLink to="/our-story">
                            Explore <span>⌄</span>
                        </NavLink>
                        <div className="nav-dropdown">
                            {exploreLinks.map(([label, to]) => (
                                <Link key={to} to={to}>
                                    {label}
                                    <b>↗</b>
                                </Link>
                            ))}
                        </div>
                    </div>
                    <NavLink to="/choosing-a-board">Find your shape</NavLink>
                </nav>
                <div className="header-actions">
                    <button
                        className="icon-action"
                        onClick={() => setSearch(!search)}
                        aria-label="Search"
                    >
                        ⌕
                    </button>
                    <Link
                        className="icon-action heart-link"
                        to="/favorites"
                        aria-label="Favorites"
                    >
                        ♡
                    </Link>
                    <Link className="bag-link" to="/cart">
                        Bag <span>{cartCount.toString().padStart(2, "0")}</span>
                    </Link>
                    <button
                        className="menu-toggle"
                        onClick={() => setOpen(!open)}
                        aria-label={open ? "Close menu" : "Open menu"}
                    >
                        {open ? "×" : "☰"}
                    </button>
                </div>
                {search && (
                    <form className="search-pop" onSubmit={submit}>
                        <input
                            autoFocus
                            value={term}
                            onChange={(e) => setTerm(e.target.value)}
                            placeholder="Search shapes, gear, stories…"
                        />
                        <button aria-label="Submit search">↗</button>
                    </form>
                )}
            </header>
            {open && (
                <div className="mobile-menu">
                    <p>SHOP</p>
                    {shopLinks.map(([label, to]) => (
                        <Link key={to} to={to} onClick={() => setOpen(false)}>
                            {label}
                            <b>↗</b>
                        </Link>
                    ))}
                    <p>DISCOVER</p>
                    {exploreLinks.map(([label, to]) => (
                        <Link key={to} to={to} onClick={() => setOpen(false)}>
                            {label}
                            <b>↗</b>
                        </Link>
                    ))}
                    <Link to="/contact" onClick={() => setOpen(false)}>
                        Contact
                    </Link>
                </div>
            )}
        </>
    );
}
export function Footer() {
    const [email, setEmail] = useState("");
    const [sent, setSent] = useState(false);
    return (
        <footer className="footer">
            <div className="footer-top">
                <div>
                    <span className="eyebrow">
                        THE GOOD STUFF, OCCASIONALLY
                    </span>
                    <h2>
                        Follow the
                        <br />
                        <i>feeling.</i>
                    </h2>
                </div>
                <form
                    className="newsletter"
                    onSubmit={(e) => {
                        e.preventDefault();
                        if (email.includes("@")) setSent(true);
                    }}
                >
                    <label htmlFor="newsletter">
                        Stories, new shapes and days worth remembering.
                    </label>
                    <div>
                        <input
                            id="newsletter"
                            type="email"
                            required
                            placeholder="Your email address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <button>
                            {sent ? "You’re on the list ✓" : "Sign me up ↗"}
                        </button>
                    </div>
                    <small>
                        By signing up, you agree to receive occasional news from
                        KORUA.
                    </small>
                </form>
            </div>
            <div className="footer-links">
                <Link className="brand footer-brand" to="/">
                    KORUA<span>SHAPES</span>
                </Link>
                <div>
                    <b>SHOP</b>
                    <Link to="/collections/snowboards">Snowboards</Link>
                    <Link to="/collections/splitboards">Splitboards</Link>
                    <Link to="/collections/apparel">Apparel</Link>
                    <Link to="/size-guide">Size guide</Link>
                </div>
                <div>
                    <b>DISCOVER</b>
                    {exploreLinks.map(([l, t]) => (
                        <Link key={t} to={t}>
                            {l}
                        </Link>
                    ))}
                </div>
                <div>
                    <b>HERE TO HELP</b>
                    <Link to="/contact">Contact</Link>
                    <Link to="/faq">FAQs</Link>
                    <Link to="/shipping-returns">Shipping & Returns</Link>
                    <Link to="/warranty">Warranty</Link>
                </div>
            </div>
            <div className="footer-bottom">
                <span>© KORUA Shapes 2026</span>
                <span>Made for the turn.</span>
                <div>
                    <Link to="/privacy">Privacy</Link>
                    <Link to="/terms">Terms</Link>
                </div>
            </div>
        </footer>
    );
}

export function ProductCard({
    product,
}: {
    product: import("../data").Product;
}) {
    const { favorites, toggleFavorite } = useStore();
    const liked = favorites.includes(product.id);
    return (
        <article className="product-card">
            <div
                className="product-visual"
                style={{ backgroundColor: product.color }}
            >
                <Link
                    to={`/products/${product.id}`}
                    aria-label={`View ${product.name}`}
                >
                    <img
                        src={product.image}
                        alt={`${product.name} in the mountains`}
                        loading="lazy"
                    />
                    <span className="view-product">View shape ↗</span>
                </Link>
                {product.label && (
                    <span className="product-label">{product.label}</span>
                )}
                <button
                    className={`favorite-button ${liked ? "is-favorite" : ""}`}
                    onClick={() => toggleFavorite(product.id)}
                    aria-label={
                        liked ? "Remove from favorites" : "Add to favorites"
                    }
                >
                    {liked ? "♥" : "♡"}
                </button>
            </div>
            <div className="product-meta">
                <div>
                    <Link
                        to={`/products/${product.id}`}
                        className="product-name"
                    >
                        {product.name}
                    </Link>
                    <p>{product.tagline}</p>
                    <span className="product-sizes">
                        {product.sizes.join("  ·  ")} cm
                    </span>
                </div>
                <strong>€{product.price}</strong>
            </div>
        </article>
    );
}

export function PageIntro({
    kicker,
    title,
    copy,
    accent,
}: {
    kicker: string;
    title: string;
    copy: string;
    accent?: string;
}) {
    return (
        <div className="page-intro">
            <span className="eyebrow">{kicker}</span>
            <h1>
                {title}
                {accent && (
                    <>
                        {" "}
                        <i>{accent}</i>
                    </>
                )}
            </h1>
            <p>{copy}</p>
        </div>
    );
}
