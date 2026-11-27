import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
    allProducts,
    apparel,
    money,
    photo,
    products,
    splitboards,
} from "../data";
import { productById, useStore } from "../store";
import { ProductCard } from "../components/Shell";
import { NotFound } from "./Support";

export function Home() {
    return (
        <main>
            <section
                className="home-hero"
                style={{ backgroundImage: `url(${photo.hero})` }}
            >
                <div className="hero-wash" />
                <div className="hero-copy">
                    <span className="eyebrow light">
                        SNOWBOARDS SHAPED FOR THE TURN
                    </span>
                    <h1>
                        Good turns.
                        <br />
                        <i>Good times.</i>
                    </h1>
                    <p>
                        We believe the best way down is the one that feels like
                        you.
                    </p>
                    <Link
                        className="button button-yellow"
                        to="/collections/snowboards"
                    >
                        Find your shape <b>↗</b>
                    </Link>
                </div>
                <span className="hero-coordinate">
                    46° 46′ N&nbsp; · &nbsp;9° 31′ E
                </span>
                <div className="hero-caption">
                    <span>01 / WINTER, SOMEWHERE</span>
                    <span>SWITZERLAND — 2,500 M</span>
                </div>
            </section>
            <section className="intro-band">
                <span className="eyebrow">A DIFFERENT WAY TO RIDE</span>
                <p>
                    We shape snowboards for the feeling that makes you take the{" "}
                    <i>long way down.</i>
                </p>
                <Link className="text-link" to="/our-story">
                    A little more about us <b>↗</b>
                </Link>
            </section>
            <section className="home-feature">
                <div
                    className="feature-image"
                    style={{ backgroundImage: `url(${photo.rider})` }}
                >
                    <span className="image-stamp">
                        SHAPED FOR
                        <br />
                        THE TURN
                    </span>
                </div>
                <div className="feature-copy">
                    <span className="eyebrow">
                        THE CLASSIC COLLECTION / 01—15
                    </span>
                    <h2>
                        A shape for
                        <br />
                        every <i>feeling.</i>
                    </h2>
                    <p>
                        From playful side hits to big mountain lines. Each shape
                        has its own personality, but they all have one thing in
                        common: a deep appreciation for a good turn.
                    </p>
                    <Link className="text-link" to="/collections/snowboards">
                        Explore snowboards <b>↗</b>
                    </Link>
                    <div className="feature-index">
                        01 / 03&nbsp;&nbsp; — &nbsp;&nbsp;SHAPED IN THE ALPS
                    </div>
                </div>
            </section>
            <section className="home-products">
                <div className="section-heading">
                    <div>
                        <span className="eyebrow">THE SHAPES PEOPLE LOVE</span>
                        <h2>
                            Made for <i>moving.</i>
                        </h2>
                    </div>
                    <Link className="text-link" to="/collections/snowboards">
                        All snowboards <b>↗</b>
                    </Link>
                </div>
                <div className="product-grid featured-grid">
                    {products.slice(0, 3).map((p) => (
                        <ProductCard key={p.id} product={p} />
                    ))}
                </div>
            </section>
            <section
                className="wide-statement"
                style={{
                    backgroundImage: `linear-gradient(90deg,rgba(12,17,19,.52),rgba(12,17,19,.03)),url(${photo.backcountry})`,
                }}
            >
                <span className="eyebrow light">FIND YOUR WAY OUT THERE</span>
                <h2>
                    Take the
                    <br />
                    <i>long way.</i>
                </h2>
                <Link
                    className="button button-outline"
                    to="/collections/splitboards"
                >
                    Discover splitboards <b>↗</b>
                </Link>
            </section>
            <section className="home-duo">
                <Link to="/choosing-a-board" className="duo-card">
                    <img
                        src={photo.mountain}
                        alt="Alpine peaks above the clouds"
                    />
                    <span className="eyebrow">NOT SURE WHERE TO START?</span>
                    <h3>
                        Find your
                        <br />
                        <i>shape.</i>
                    </h3>
                    <span className="duo-arrow">
                        Explore the board finder ↗
                    </span>
                </Link>
                <Link to="/our-story" className="duo-story">
                    <span className="eyebrow">SMALL SHAPES. BIG FEELING.</span>
                    <h3>
                        Born from a<br />
                        love of the <i>turn.</i>
                    </h3>
                    <span className="text-link">
                        Meet KORUA <b>↗</b>
                    </span>
                    <span className="large-number">01</span>
                </Link>
            </section>
            <section className="home-video">
                <div
                    className="video-photo"
                    style={{ backgroundImage: `url(${photo.snow})` }}
                />
                <div className="video-label">
                    <span className="eyebrow">A FILM BY KORUA SHAPES</span>
                    <h2>
                        Made of
                        <br />
                        <i>Winter.</i>
                    </h2>
                    <Link to="/videos" className="text-link">
                        Watch the films <b>↗</b>
                    </Link>
                </div>
                <Link
                    to="/videos"
                    className="play-mark"
                    aria-label="Watch KORUA videos"
                >
                    ▶
                </Link>
            </section>
            <section className="closing-cta">
                <span className="eyebrow">THE MOUNTAIN IS CALLING</span>
                <h2>
                    See you
                    <br />
                    <i>out there.</i>
                </h2>
                <Link
                    className="button button-black"
                    to="/collections/snowboards"
                >
                    Shop all shapes <b>↗</b>
                </Link>
            </section>
        </main>
    );
}

const collectionInfo = {
    snowboards: {
        name: "Snowboards",
        kicker: "THE SHAPES / CARRY-OVER COLLECTION",
        copy: "Every KORUA shape starts with a simple idea: make the turn the best part of your day. Find the shape that feels like you.",
        products,
    },
    splitboards: {
        name: "Splitboards",
        kicker: "UP THERE, OUT THERE",
        copy: "For the places that ask a little more of you. Touring shapes built for the climb, and made to come alive on the way back down.",
        products: splitboards,
    },
    apparel: {
        name: "Apparel",
        kicker: "OFF THE MOUNTAIN / ON THE WAY",
        copy: "Considered layers for early starts, long drives and the quiet hours around a day in the snow.",
        products: apparel,
    },
} as const;
export function Collection() {
    const { kind = "snowboards" } = useParams();
    const config =
        collectionInfo[kind as keyof typeof collectionInfo] ||
        collectionInfo.snowboards;
    const [line, setLine] = useState("All");
    const [terrain, setTerrain] = useState("All");
    const [sort, setSort] = useState("featured");
    const [query, setQuery] = useState("");
    const available = [...new Set(config.products.map((p) => p.line))];
    const terrains = ["All", ...new Set(config.products.map((p) => p.terrain))];
    const filtered = [...config.products].filter(
        (p) =>
            (line === "All" || p.line === line) &&
            (terrain === "All" || p.terrain === terrain) &&
            `${p.name} ${p.tagline}`
                .toLowerCase()
                .includes(query.toLowerCase()),
    );
    if (sort === "low") filtered.sort((a, b) => a.price - b.price);
    if (sort === "high") filtered.sort((a, b) => b.price - a.price);
    if (sort === "az") filtered.sort((a, b) => a.name.localeCompare(b.name));
    return (
        <main className="collection-page">
            <section
                className="collection-banner"
                style={{
                    backgroundImage: `url(${kind === "splitboards" ? photo.backcountry : kind === "apparel" ? photo.rider : photo.mountain})`,
                }}
            >
                <span className="eyebrow light">
                    KORUA SHAPES / {config.kicker}
                </span>
                <h1>{config.name}</h1>
            </section>
            <div className="collection-description">
                <p>{config.copy}</p>
                <span>{String(filtered.length).padStart(2, "0")} SHAPES</span>
            </div>
            <div className="collection-tools">
                <div className="filter-row">
                    <label>
                        LINE{" "}
                        <select
                            value={line}
                            onChange={(e) => setLine(e.target.value)}
                        >
                            <option>All</option>
                            {available.map((x) => (
                                <option key={x}>{x}</option>
                            ))}
                        </select>
                    </label>
                    <label>
                        RIDE{" "}
                        <select
                            value={terrain}
                            onChange={(e) => setTerrain(e.target.value)}
                        >
                            {terrains.map((x) => (
                                <option key={x}>{x}</option>
                            ))}
                        </select>
                    </label>
                    <label className="search-filter">
                        SEARCH{" "}
                        <input
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Find a shape"
                        />
                    </label>
                </div>
                <label className="sort-control">
                    SORT BY{" "}
                    <select
                        value={sort}
                        onChange={(e) => setSort(e.target.value)}
                    >
                        <option value="featured">Featured</option>
                        <option value="low">Price: low to high</option>
                        <option value="high">Price: high to low</option>
                        <option value="az">Name: A–Z</option>
                    </select>
                </label>
            </div>
            <div className="product-grid collection-grid">
                {filtered.map((p) => (
                    <ProductCard key={p.id} product={p} />
                ))}
            </div>
            {filtered.length === 0 && (
                <div className="empty-state">
                    No shapes match that search.{" "}
                    <button
                        onClick={() => {
                            setQuery("");
                            setLine("All");
                            setTerrain("All");
                        }}
                    >
                        Clear filters ↗
                    </button>
                </div>
            )}
            <div className="collection-note">
                <span className="eyebrow">GOOD TO KNOW</span>
                <p>
                    Not sure which shape suits your riding? We’d love to help.
                </p>
                <Link className="text-link" to="/choosing-a-board">
                    Visit the shape finder <b>↗</b>
                </Link>
            </div>
        </main>
    );
}

export function ProductPage() {
    const { id = "" } = useParams();
    const product = productById(id);
    const { add } = useStore();
    const [size, setSize] = useState("");
    const [added, setAdded] = useState(false);
    if (!product) return <NotFound />;
    const related = allProducts
        .filter((p) => p.category === product.category && p.id !== product.id)
        .slice(0, 3);
    return (
        <main className="product-page">
            <div className="breadcrumbs">
                <Link to="/">Home</Link>
                <span>/</span>
                <Link to={`/collections/${product.category}`}>
                    {product.category}
                </Link>
                <span>/</span>
                <span>{product.name}</span>
            </div>
            <div className="product-detail">
                <div className="product-gallery">
                    <div
                        className="gallery-main"
                        style={{ backgroundColor: product.color }}
                    >
                        <img
                            src={product.image}
                            alt={`${product.name} in its element`}
                        />
                        <span className="gallery-count">01 / 04</span>
                    </div>
                    <div className="gallery-secondary">
                        <img
                            src={photo.backcountry}
                            alt="The mountain terrain KORUA boards are made for"
                        />
                        <img src={photo.snow} alt="Winter mountain detail" />
                    </div>
                </div>
                <div className="product-buy">
                    <span className="eyebrow">
                        {product.line.toUpperCase()} SHAPE / BUILT TO LAST
                    </span>
                    <h1>{product.name}</h1>
                    <p className="buy-tagline">{product.tagline}</p>
                    <strong className="buy-price">
                        {money(product.price)}
                    </strong>
                    <p className="buy-copy">{product.description}</p>
                    <div className="detail-divider" />
                    <div className="size-heading">
                        <b>Select your size</b>
                        <Link to="/size-guide">Size guide ↗</Link>
                    </div>
                    <div className="size-options">
                        {product.sizes.map((s) => (
                            <button
                                key={s}
                                onClick={() => {
                                    setSize(s);
                                    setAdded(false);
                                }}
                                className={size === s ? "selected" : ""}
                            >
                                {s}
                            </button>
                        ))}
                    </div>
                    <button
                        className="button button-yellow add-button"
                        onClick={() => {
                            if (size) {
                                add(product.id, size);
                                setAdded(true);
                            }
                        }}
                    >
                        {added
                            ? "Added to bag ✓"
                            : size
                              ? "Add to bag — " + money(product.price)
                              : "Select a size"}{" "}
                        <b>↗</b>
                    </button>
                    {!size && (
                        <p className="size-hint">Choose a size to continue</p>
                    )}
                    <ul className="service-points">
                        <li>↗ &nbsp;Ships in 2–5 working days</li>
                        <li>↗ &nbsp;2 year warranty</li>
                        <li>↗ &nbsp;1% for the Planet</li>
                    </ul>
                    <details>
                        <summary>
                            Shape & personality <span>+</span>
                        </summary>
                        <p>
                            {product.description} It rewards a relaxed stance,
                            an open mind, and a willingness to take one more
                            lap.
                        </p>
                    </details>
                    <details>
                        <summary>
                            Materials & construction <span>+</span>
                        </summary>
                        <p>
                            A poplar light wood core, biaxial fiberglass and a
                            premium sintered base give this shape its lively and
                            dependable feel.
                        </p>
                    </details>
                    <details>
                        <summary>
                            Shipping & returns <span>+</span>
                        </summary>
                        <p>
                            Orders ship in 2–5 working days. Take 21 days to
                            decide. See our{" "}
                            <Link to="/shipping-returns">
                                shipping & returns details
                            </Link>
                            .
                        </p>
                    </details>
                </div>
            </div>
            <section className="product-specs">
                <span className="eyebrow">A FEW USEFUL DETAILS</span>
                <h2>
                    Designed to <i>feel good.</i>
                </h2>
                <div className="spec-grid">
                    <div>
                        <b>01 / TERRAIN</b>
                        <span>{product.terrain}</span>
                    </div>
                    <div>
                        <b>02 / CAMBER</b>
                        <span>{product.camber || "All day comfort"}</span>
                    </div>
                    <div>
                        <b>03 / FLEX</b>
                        <span>Playful · Responsive</span>
                    </div>
                    <div>
                        <b>04 / FEELING</b>
                        <span>More turns, fewer straight lines.</span>
                    </div>
                </div>
            </section>
            <section className="related">
                <div className="section-heading">
                    <div>
                        <span className="eyebrow">KEEP EXPLORING</span>
                        <h2>
                            More <i>shapes.</i>
                        </h2>
                    </div>
                </div>
                <div className="product-grid">
                    {related.map((p) => (
                        <ProductCard key={p.id} product={p} />
                    ))}
                </div>
            </section>
        </main>
    );
}
