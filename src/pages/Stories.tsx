import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { allProducts, money, photo } from "../data";
import { productById, useStore } from "../store";
import { PageIntro, ProductCard } from "../components/Shell";

export function OurStory() {
    return (
        <main className="story-page">
            <section className="story-lead">
                <div>
                    <span className="eyebrow">
                        A LITTLE ABOUT US / EST. 2012
                    </span>
                    <h1>
                        Born from
                        <br />a love of
                        <br />
                        <i>the turn.</i>
                    </h1>
                    <p>
                        We’re KORUA. A crew of snowboarders, shapers and friends
                        who believe in making time for a few more turns.
                    </p>
                </div>
                <img src={photo.backcountry} alt="A quiet alpine landscape" />
            </section>
            <section className="story-manifesto">
                <span className="eyebrow">WHAT WE BELIEVE</span>
                <p>
                    There’s no one right way to ride. There’s only the one that
                    makes you smile on the way back up.
                </p>
                <Link to="/collections/snowboards" className="text-link">
                    Find your shape <b>↗</b>
                </Link>
            </section>
            <section
                className="story-image"
                style={{ backgroundImage: `url(${photo.rider})` }}
            >
                <span>BRANNENBURG, BAVARIA — WHERE IT ALL STARTED</span>
            </section>
            <section className="story-origin">
                <div>
                    <span className="eyebrow">A SIMPLE IDEA</span>
                    <h2>
                        Less about
                        <br />
                        the destination.
                        <br />
                        More about the <i>line.</i>
                    </h2>
                </div>
                <div>
                    <p>
                        Founded in 2012, KORUA grew out of a shared fascination
                        with the art of turning. We started experimenting with
                        new shapes and asking a simple question: what if our
                        boards helped us experience the mountain in a new way?
                    </p>
                    <p>
                        Today, we’re still a close-knit team based in the
                        Bavarian Alps. We build with intention, test our ideas
                        where we live and ride, and keep making room for
                        different styles, different bodies and different days on
                        snow.
                    </p>
                    <Link className="text-link" to="/tech-talks">
                        How we make our shapes <b>↗</b>
                    </Link>
                </div>
            </section>
            <section className="story-foot">
                <h2>
                    Keep it
                    <br />
                    <i>playful.</i>
                </h2>
                <Link
                    className="button button-yellow"
                    to="/collections/snowboards"
                >
                    Meet the shapes ↗
                </Link>
            </section>
        </main>
    );
}

export function ChoosingBoard() {
    const [terrain, setTerrain] = useState("");
    const [style, setStyle] = useState("");
    const recommendation =
        terrain === "Powder"
            ? "dart"
            : terrain === "Piste"
              ? "cafe"
              : style === "Playful"
                ? "otto"
                : "transition";
    return (
        <main className="chooser-page">
            <PageIntro
                kicker="A LITTLE HELP FROM YOUR FRIENDS"
                title="Find your"
                accent="shape."
                copy="No two days on snow feel the same. Tell us what you love and we’ll point you toward a place to start."
            />
            <div className="chooser-layout">
                <div className="quiz">
                    <span className="eyebrow">01 / YOUR TERRAIN</span>
                    <h2>
                        Where do you
                        <br />
                        <i>come alive?</i>
                    </h2>
                    <div className="choice-list">
                        {["Powder", "Piste", "All mountain"].map((x) => (
                            <button
                                className={terrain === x ? "chosen" : ""}
                                key={x}
                                onClick={() => setTerrain(x)}
                            >
                                {x}
                                <span>{terrain === x ? "✓" : "↗"}</span>
                            </button>
                        ))}
                    </div>
                    <span className="eyebrow">02 / YOUR TEMPO</span>
                    <h2>
                        What’s your
                        <br />
                        <i>kind of day?</i>
                    </h2>
                    <div className="choice-list">
                        {[
                            "Playful",
                            "Fast & smooth",
                            "A bit of everything",
                        ].map((x) => (
                            <button
                                className={style === x ? "chosen" : ""}
                                key={x}
                                onClick={() => setStyle(x)}
                            >
                                {x}
                                <span>{style === x ? "✓" : "↗"}</span>
                            </button>
                        ))}
                    </div>
                </div>
                <div
                    className="quiz-aside"
                    style={{ backgroundImage: `url(${photo.snow})` }}
                >
                    <span className="eyebrow light">OUR SHORT ANSWER</span>
                    {terrain && style ? (
                        <>
                            <p>Sounds like a day for</p>
                            <h2>{productById(recommendation)?.name}</h2>
                            <span>{productById(recommendation)?.tagline}</span>
                            <Link
                                className="button button-yellow"
                                to={`/products/${recommendation}`}
                            >
                                Meet this shape ↗
                            </Link>
                        </>
                    ) : (
                        <>
                            <h2>
                                Start with
                                <br />
                                <i>the feeling.</i>
                            </h2>
                            <p>
                                Pick a terrain and riding style and we’ll make a
                                considered recommendation.
                            </p>
                        </>
                    )}
                </div>
            </div>
            <div className="chooser-note">
                Every rider is different. Use this as a starting point, then ask
                us anything on our <Link to="/contact">contact page ↗</Link>.
            </div>
        </main>
    );
}

export function Videos() {
    return (
        <main className="videos-page">
            <section
                className="video-hero"
                style={{ backgroundImage: `url(${photo.rider})` }}
            >
                <span className="eyebrow light">MOVING PICTURES / 01—04</span>
                <h1>
                    Stories from
                    <br />
                    <i>out there.</i>
                </h1>
                <Link to="#films" className="button button-outline">
                    Explore the films ↓
                </Link>
            </section>
            <div className="video-intro">
                <span className="eyebrow">A FEW FAVOURITE DAYS</span>
                <p>People, places and lines that remind us why we ride.</p>
            </div>
            <section className="films-grid" id="films">
                <article
                    className="film film-wide"
                    style={{ backgroundImage: `url(${photo.backcountry})` }}
                >
                    <span className="play-mark">▶</span>
                    <div>
                        <span className="eyebrow light">
                            KORUA FILMS / 12:48
                        </span>
                        <h2>
                            Shapes of
                            <br />
                            <i>Alaska.</i>
                        </h2>
                        <p>
                            A small crew, a lot of snow, and a place that makes
                            you feel wonderfully small.
                        </p>
                    </div>
                </article>
                <article
                    className="film"
                    style={{ backgroundImage: `url(${photo.mountain})` }}
                >
                    <span className="play-mark">▶</span>
                    <div>
                        <span className="eyebrow light">
                            FIELD NOTES / 06:12
                        </span>
                        <h2>
                            Turn
                            <br />
                            <i>again.</i>
                        </h2>
                        <p>One more lap before last chair.</p>
                    </div>
                </article>
                <article className="film film-blue">
                    <span className="play-mark dark">▶</span>
                    <div>
                        <span className="eyebrow">
                            A DAY WITH THE TEAM / 08:32
                        </span>
                        <h2>
                            The long
                            <br />
                            <i>way down.</i>
                        </h2>
                        <p>Friends, fresh snow and no particular plan.</p>
                    </div>
                </article>
            </section>
            <p className="video-availability">
                Films are previews for the KORUA moving image archive.
            </p>
        </main>
    );
}

export function TechTalks() {
    return (
        <main className="tech-page">
            <section className="tech-hero">
                <div>
                    <span className="eyebrow">
                        UNDER THE TOPSHEET / TECH TALKS
                    </span>
                    <h1>
                        Shape is
                        <br />
                        <i>everything.</i>
                    </h1>
                    <p>
                        We keep the technology purposeful. The goal is not
                        complexity. It’s the feeling of a turn that comes
                        naturally.
                    </p>
                </div>
                <img src={photo.mountain} alt="Sharp alpine ridge in winter" />
            </section>
            <section className="tech-principles">
                <span className="eyebrow">HOW A KORUA WORKS</span>
                <article>
                    <b>01</b>
                    <div>
                        <h2>The outline</h2>
                        <p>
                            Every silhouette begins with a reason. Taper,
                            sidecut and stance work together to make the board
                            feel predictable and alive.
                        </p>
                    </div>
                    <span>01 — 03</span>
                </article>
                <article>
                    <b>02</b>
                    <div>
                        <h2>Float camber</h2>
                        <p>
                            Camber underfoot holds its line and returns energy
                            through the turn. An early rise in the nose adds
                            float and makes turn initiation feel easy.
                        </p>
                    </div>
                    <span>02 — 03</span>
                </article>
                <article>
                    <b>03</b>
                    <div>
                        <h2>Materials, with purpose</h2>
                        <p>
                            A lively wood core, balanced fiberglass and a
                            durable sintered base create a ride that feels
                            composed across changing snow.
                        </p>
                    </div>
                    <span>03 — 03</span>
                </article>
            </section>
            <section
                className="tech-image"
                style={{ backgroundImage: `url(${photo.snow})` }}
            >
                <span className="eyebrow light">
                    BUILT TO COME ALIVE IN A TURN
                </span>
            </section>
            <div className="tech-cta">
                <p>Every shape has its own personality.</p>
                <Link className="text-link" to="/collections/snowboards">
                    Get to know them <b>↗</b>
                </Link>
            </div>
        </main>
    );
}

export function Friends() {
    return (
        <main className="friends-page">
            <PageIntro
                kicker="THE PEOPLE MAKE THE PLACE"
                title="Friends &"
                accent="family."
                copy="A loose collection of people who share a love for riding creatively and finding a little joy in the everyday."
            />
            <section className="friends-feature">
                <img src={photo.rider} alt="A rider spending a day on snow" />
                <div>
                    <span className="eyebrow">MORE THAN A TEAM</span>
                    <h2>
                        Same snow.
                        <br />
                        <i>Different lines.</i>
                    </h2>
                    <p>
                        Our friends ride how they ride. They come from different
                        places, have different ideas of a perfect day, and make
                        the whole thing more interesting.
                    </p>
                    <Link className="text-link" to="/videos">
                        Get to know the crew <b>↗</b>
                    </Link>
                </div>
            </section>
            <section className="friends-values">
                <div>
                    <b>01</b>
                    <span>Be curious.</span>
                </div>
                <div>
                    <b>02</b>
                    <span>Make room.</span>
                </div>
                <div>
                    <b>03</b>
                    <span>Have a good time.</span>
                </div>
            </section>
        </main>
    );
}

export function Events() {
    return (
        <main className="events-page">
            <section className="events-lead">
                <span className="eyebrow">COME SAY HELLO / TEST A SHAPE</span>
                <h1>
                    Try it.
                    <br />
                    <i>Ride it.</i>
                </h1>
                <p>
                    There’s no better way to find your shape than to feel it for
                    yourself. Meet the crew, try a few boards and ask the people
                    who ride them every day.
                </p>
            </section>
            <section
                className="events-photo"
                style={{ backgroundImage: `url(${photo.backcountry})` }}
            >
                <span className="eyebrow light">
                    TEST A SHAPE IN ITS ELEMENT
                </span>
            </section>
            <section className="event-list">
                <div className="event-list-head">
                    <span className="eyebrow">DEMO CENTERS</span>
                    <span>TEST RIDES BY ARRANGEMENT</span>
                </div>
                {[
                    ["GERMANY", "KORUA Headquarters · Brannenburg", "Test boards by appointment · info@koruashapes.com"],
                    ["SWITZERLAND", "Top Secret · Davos", "Independent demo center · tsshop@topsecretdavos.ch"],
                    ["FRANCE", "Zero G · Chamonix", "Independent demo center · info@zerogchamonix.com"],
                    ["AUSTRIA", "S’No Control · St. Anton", "Independent demo center · info@albersport.com"],
                ].map(([date, place, event]) => (
                    <article key={place}>
                        <time>{date}</time>
                        <div>
                            <b>{place}</b>
                            <span>{event}</span>
                        </div>
                        <Link to="/contact" aria-label={`Ask about ${place}`}>
                            ↗
                        </Link>
                    </article>
                ))}
            </section>
            <p className="events-note">
                Available shapes and sizes vary by location. Please contact the
                demo center ahead of your visit.{" "}
                <Link to="/contact">Ask our crew ↗</Link>
            </p>
        </main>
    );
}

export function SearchPage() {
    const [params] = useSearchParams();
    const q = params.get("q") || "";
    const results = allProducts.filter((p) =>
        `${p.name} ${p.tagline} ${p.category}`
            .toLowerCase()
            .includes(q.toLowerCase()),
    );
    return (
        <main className="search-page">
            <PageIntro
                kicker="FIND YOUR THING"
                title="Search"
                accent="KORUA."
                copy={
                    q
                        ? `Showing ${results.length} result${results.length === 1 ? "" : "s"} for “${q}”.`
                        : "Explore shapes, clothing and equipment."
                }
            />
            <form className="big-search" action="/search">
                <input
                    type="search"
                    name="q"
                    defaultValue={q}
                    placeholder="Try Otto, splitboard, fleece…"
                />
                <button>Search ↗</button>
            </form>
            {results.length ? (
                <div className="product-grid search-grid">
                    {results.map((p) => (
                        <ProductCard key={p.id} product={p} />
                    ))}
                </div>
            ) : (
                <div className="empty-state">
                    Nothing matched that search. Try another shape or{" "}
                    <Link to="/collections/snowboards">
                        browse the boards ↗
                    </Link>
                    .
                </div>
            )}
        </main>
    );
}

export function Cart() {
    const { cart, change } = useStore();
    const items = cart
        .map((item) => ({ item, product: productById(item.id) }))
        .filter(
            (
                x,
            ): x is {
                item: (typeof cart)[number];
                product: NonNullable<ReturnType<typeof productById>>;
            } => Boolean(x.product),
        );
    const total = items.reduce(
        (sum, { item, product }) => sum + item.quantity * product.price,
        0,
    );
    return (
        <main className="cart-page">
            <PageIntro
                kicker="YOUR NEXT GOOD DAY"
                title="The"
                accent="bag."
                copy={
                    items.length
                        ? `${items.length} different shape${items.length === 1 ? "" : "s"} for the days ahead.`
                        : "Your bag is taking a quiet moment."
                }
            />
            {items.length ? (
                <>
                    <div className="cart-table">
                        {items.map(({ item, product }) => (
                            <article key={`${item.id}-${item.size}`}>
                                <img src={product.image} alt={product.name} />
                                <div className="cart-info">
                                    <span className="eyebrow">
                                        {product.category.toUpperCase()}
                                    </span>
                                    <Link to={`/products/${product.id}`}>
                                        {product.name}
                                    </Link>
                                    <span>Size {item.size} cm</span>
                                    <button
                                        className="remove-item"
                                        onClick={() =>
                                            change(item.id, item.size, 0)
                                        }
                                    >
                                        Remove
                                    </button>
                                </div>
                                <div className="quantity">
                                    <button
                                        onClick={() =>
                                            change(
                                                item.id,
                                                item.size,
                                                item.quantity - 1,
                                            )
                                        }
                                        aria-label="Decrease quantity"
                                    >
                                        −
                                    </button>
                                    <span>{item.quantity}</span>
                                    <button
                                        onClick={() =>
                                            change(
                                                item.id,
                                                item.size,
                                                item.quantity + 1,
                                            )
                                        }
                                        aria-label="Increase quantity"
                                    >
                                        +
                                    </button>
                                </div>
                                <strong>
                                    {money(item.quantity * product.price)}
                                </strong>
                            </article>
                        ))}
                    </div>
                    <div className="cart-total">
                        <div>
                            <span>Subtotal</span>
                            <b>{money(total)}</b>
                        </div>
                        <p>Shipping and taxes calculated at checkout.</p>
                        <button
                            className="button button-black"
                            onClick={() =>
                                alert(
                                    "Thanks for shopping with KORUA. Checkout is ready to connect to a store backend.",
                                )
                            }
                        >
                            Continue to checkout ↗
                        </button>
                        <Link
                            to="/collections/snowboards"
                            className="text-link"
                        >
                            Keep looking around
                        </Link>
                    </div>
                </>
            ) : (
                <div className="empty-state cart-empty">
                    A good day starts somewhere.{" "}
                    <Link to="/collections/snowboards">
                        Take a look around ↗
                    </Link>
                </div>
            )}
        </main>
    );
}

export function Favorites() {
    const { favorites, toggleFavorite } = useStore();
    const items = allProducts.filter((p) => favorites.includes(p.id));
    return (
        <main className="favorites-page">
            <PageIntro
                kicker="SAVED FOR LATER"
                title="Your"
                accent="shapes."
                copy="Keep the ones that caught your eye close by."
            />
            {items.length ? (
                <>
                    <div className="product-grid">
                        {items.map((p) => (
                            <div className="favorite-item" key={p.id}>
                                <ProductCard product={p} />
                                <button onClick={() => toggleFavorite(p.id)}>
                                    Remove from saved ↗
                                </button>
                            </div>
                        ))}
                    </div>
                </>
            ) : (
                <div className="empty-state">
                    Nothing saved just yet.{" "}
                    <Link to="/collections/snowboards">
                        Explore the shapes ↗
                    </Link>
                </div>
            )}
        </main>
    );
}
