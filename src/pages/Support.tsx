import { useState } from "react";
import { Link } from "react-router-dom";
import { PageIntro } from "../components/Shell";

export function Contact() {
    const [sent, setSent] = useState(false);
    return (
        <main className="contact-page">
            <section className="contact-head">
                <span className="eyebrow">WE’RE REAL PEOPLE, WE PROMISE</span>
                <h1>
                    Let’s <i>talk.</i>
                </h1>
                <p>
                    Shape questions, order questions, snow questions. Drop us a
                    line and our crew will get back to you.
                </p>
            </section>
            <div className="contact-layout">
                <form
                    className="contact-form"
                    onSubmit={(e) => {
                        e.preventDefault();
                        setSent(true);
                    }}
                >
                    {sent ? (
                        <div className="form-success">
                            <span className="eyebrow">MESSAGE RECEIVED</span>
                            <h2>
                                Thanks for
                                <br />
                                <i>reaching out.</i>
                            </h2>
                            <p>
                                We’ll be in touch as soon as we’re back from the
                                mountain.
                            </p>
                        </div>
                    ) : (
                        <>
                            <label>
                                Your name
                                <input
                                    required
                                    name="name"
                                    placeholder="Name"
                                    minLength={2}
                                />
                            </label>
                            <label>
                                Email address
                                <input
                                    required
                                    type="email"
                                    name="email"
                                    placeholder="you@example.com"
                                />
                            </label>
                            <label>
                                What’s on your mind?
                                <select name="topic" required defaultValue="">
                                    <option value="" disabled>
                                        Select a topic
                                    </option>
                                    <option>Choosing a board</option>
                                    <option>Order & shipping</option>
                                    <option>Warranty</option>
                                    <option>Something else</option>
                                </select>
                            </label>
                            <label>
                                Your message
                                <textarea
                                    required
                                    name="message"
                                    rows={5}
                                    minLength={12}
                                    placeholder="Tell us a little more…"
                                />
                            </label>
                            <button className="button button-black">
                                Send it over ↗
                            </button>
                        </>
                    )}
                </form>
                <aside className="contact-aside">
                    <span className="eyebrow">FIND US</span>
                    <h2>
                        Close to
                        <br />
                        <i>the snow.</i>
                    </h2>
                    <p>
                        KORUA International GmbH
                        <br />
                        Bahnhofstrasse 75
                        <br />
                        83098 Brannenburg
                        <br />
                        Germany
                    </p>
                    <a href="mailto:info@koruashapes.com">
                        info@koruashapes.com ↗
                    </a>
                    <span className="aside-note">
                        Usually around Monday—Friday
                        <br />
                        09:00—16:00 CET
                    </span>
                </aside>
            </div>
        </main>
    );
}

const faqs = [
    [
        "How do I choose the right board size?",
        "Your weight, boot size, riding style and preferred terrain all play a part. Our board finder can point you toward a shape, and the size guide gives practical references for each board. You can always write to us if you would like a second opinion.",
    ],
    [
        "How long does shipping take?",
        "Orders generally leave us within 1–2 working days and arrive in 2–5 working days depending on your destination. Large items travel with a specialist carrier.",
    ],
    [
        "Can I return my order?",
        "You have 21 days from delivery to decide. Items should be unused and returned in their original packaging. Please contact us before sending a snowboard back so we can help organise the return.",
    ],
    [
        "What does the 2 year warranty cover?",
        "Our manufacturer warranty covers material or production defects for two years from purchase. Normal wear, misuse and impact damage are not covered. Visit our warranty page to start a claim.",
    ],
    [
        "Where can I try a KORUA board?",
        "We host demos through the season and work with independent shops around the world. Check the Demos & Events page or get in touch to find a test ride near you.",
    ],
    [
        "What is the difference between brushed and gloss?",
        "Our brushed topsheet is lighter, durable and naturally snow repellent. Gloss is a classic, smooth finish. The core and shape remain the same.",
    ],
];
export function FAQ() {
    const [open, setOpen] = useState<number | null>(0);
    return (
        <main className="faq-page">
            <PageIntro
                kicker="THE USEFUL DETAILS"
                title="Good"
                accent="questions."
                copy="The things people ask us most. Still need a hand? We’re only an email away."
            />
            <div className="faq-layout">
                <nav>
                    {[
                        "Boards & sizing",
                        "Orders & shipping",
                        "Returns & warranty",
                        "Other things",
                    ].map((x, i) => (
                        <a href={`#faq-${i}`} key={x}>
                            {String(i + 1).padStart(2, "0")} &nbsp;{x}
                        </a>
                    ))}
                    <Link to="/contact">Ask us directly ↗</Link>
                </nav>
                <div className="faq-questions">
                    {faqs.map(([q, a], i) => (
                        <section
                            id={`faq-${i < 2 ? 0 : i < 4 ? 2 : 3}`}
                            key={q}
                        >
                            <button
                                onClick={() => setOpen(open === i ? null : i)}
                                aria-expanded={open === i}
                            >
                                <span>{q}</span>
                                <b>{open === i ? "−" : "+"}</b>
                            </button>
                            {open === i && <p>{a}</p>}
                        </section>
                    ))}
                </div>
            </div>
        </main>
    );
}

export function SizeGuide() {
    return (
        <main className="size-guide">
            <PageIntro
                kicker="A GOOD PLACE TO START"
                title="Size"
                accent="guide."
                copy="Your ideal size depends on your weight, boot size, riding style and the shape you choose. Use this as a reference, not a rulebook."
            />
            <div className="size-guide-intro">
                <p>
                    Every shape rides a little differently. For example, a wider
                    powder shape can often be ridden shorter than a traditional
                    all-mountain board. If you’re between sizes or not quite
                    sure, <Link to="/contact">we’re happy to help ↗</Link>
                </p>
                <Link className="button button-yellow" to="/choosing-a-board">
                    Find your shape ↗
                </Link>
            </div>
            <h2>Otto / Classic line</h2>
            <div className="table-scroll">
                <table>
                    <thead>
                        <tr>
                            <th>Length</th>
                            <th>Rider weight</th>
                            <th>Max boot (EU)</th>
                            <th>Best for</th>
                        </tr>
                    </thead>
                    <tbody>
                        {[
                            [
                                "148",
                                "40–75 kg",
                                "42",
                                "Lighter riders, freestyle feel",
                            ],
                            [
                                "153",
                                "45–80 kg",
                                "43",
                                "Playful all-round riding",
                            ],
                            [
                                "157",
                                "55–90 kg",
                                "44",
                                "Versatile everyday size",
                            ],
                            [
                                "161",
                                "60–95+ kg",
                                "47",
                                "More stability and speed",
                            ],
                            [
                                "164",
                                "65–100 kg",
                                "48",
                                "Longer, stronger lines",
                            ],
                        ].map((row) => (
                            <tr key={row[0]}>
                                {row.map((x) => (
                                    <td key={x}>{x}</td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <p className="fine-print">
                Measurements vary by shape and are intended as general guidance.
                Rider preference matters, too.
            </p>
            <Link className="text-link" to="/collections/snowboards">
                Browse all shapes <b>↗</b>
            </Link>
        </main>
    );
}

export function Shipping() {
    return (
        <main className="policy-page">
            <PageIntro
                kicker="FROM OUR DOOR TO YOURS"
                title="Shipping &"
                accent="returns."
                copy="We want the good part to be opening the box. Here’s what happens before and after."
            />
            <div className="policy-rows">
                <section>
                    <span>01</span>
                    <div>
                        <h2>Shipping</h2>
                        <p>
                            Orders are usually processed in 1–2 working days and
                            delivered in 2–5 working days. Delivery times vary
                            by country and carrier. A tracking link is sent as
                            soon as your order leaves our warehouse.
                        </p>
                        <p>
                            Board and splitboard shipping starts at €12 for many
                            European destinations. Boards over €600 ship free to
                            selected nearby zones. Final rates and any
                            applicable duties are shown at checkout.
                        </p>
                    </div>
                </section>
                <section>
                    <span>02</span>
                    <div>
                        <h2>Returns</h2>
                        <p>
                            You have 21 days from delivery to decide. Products
                            should be unused and returned in their original
                            packaging. Return shipping is the customer’s
                            responsibility.
                        </p>
                        <p>
                            Boards are bulky items. Please{" "}
                            <Link to="/contact">contact our crew</Link> before
                            returning one so we can help you arrange safe
                            transport.
                        </p>
                    </div>
                </section>
                <section>
                    <span>03</span>
                    <div>
                        <h2>Need a hand?</h2>
                        <p>
                            If a parcel arrives damaged or something does not
                            look right, keep the packaging and send us a note
                            with your order number and a few photos.
                        </p>
                        <Link className="text-link" to="/contact">
                            Contact customer service <b>↗</b>
                        </Link>
                    </div>
                </section>
            </div>
        </main>
    );
}

export function Warranty() {
    const [sent, setSent] = useState(false);
    return (
        <main className="warranty-page">
            <section className="warranty-lead">
                <span className="eyebrow light">
                    WE STAND BEHIND OUR SHAPES
                </span>
                <h1>
                    Made to
                    <br />
                    <i>keep going.</i>
                </h1>
                <p>
                    Every KORUA board includes a two year manufacturer warranty
                    against material and production defects.
                </p>
            </section>
            <div className="warranty-content">
                <div>
                    <h2>What’s covered</h2>
                    <p>
                        The warranty covers defects in materials and workmanship
                        under normal use within two years of purchase. Keep your
                        proof of purchase to make a claim.
                    </p>
                    <h2>What isn’t covered</h2>
                    <p>
                        Normal wear and tear, impact damage, misuse, incorrect
                        storage, modifications and damage caused by transport
                        are not considered manufacturing defects.
                    </p>
                    <Link to="/faq" className="text-link">
                        Read common questions <b>↗</b>
                    </Link>
                </div>
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        setSent(true);
                    }}
                >
                    {sent ? (
                        <>
                            <span className="eyebrow">CLAIM STARTED</span>
                            <h2>
                                We have
                                <br />
                                <i>your details.</i>
                            </h2>
                            <p>Our team will follow up with the next steps.</p>
                        </>
                    ) : (
                        <>
                            <span className="eyebrow">START A CLAIM</span>
                            <label>
                                Your name
                                <input required minLength={2} />
                            </label>
                            <label>
                                Email
                                <input required type="email" />
                            </label>
                            <label>
                                Product / order number
                                <input required />
                            </label>
                            <label>
                                What happened?
                                <textarea required minLength={10} rows={4} />
                            </label>
                            <button className="button button-black">
                                Send a warranty request ↗
                            </button>
                        </>
                    )}
                </form>
            </div>
        </main>
    );
}

export function Account() {
    const [mode, setMode] = useState<"signin" | "create">("signin");
    const [message, setMessage] = useState("");
    return (
        <main className="account-page">
            <div className="account-card">
                <span className="eyebrow">A LITTLE SPACE FOR YOUR ORDERS</span>
                <h1>
                    {mode === "signin" ? "Welcome" : "Join the"}
                    <br />
                    <i>{mode === "signin" ? "back." : "crew."}</i>
                </h1>
                <p>
                    {mode === "signin"
                        ? "Sign in to see your KORUA order history."
                        : "Create an account to keep the good things together."}
                </p>
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        setMessage(
                            "Account sign-in is ready to connect to the KORUA store.",
                        );
                    }}
                >
                    <label>
                        Email address
                        <input
                            required
                            type="email"
                            placeholder="you@example.com"
                        />
                    </label>
                    <label>
                        Password
                        <input
                            required
                            type="password"
                            minLength={8}
                            placeholder="At least 8 characters"
                        />
                    </label>
                    <button className="button button-black">
                        {mode === "signin" ? "Sign in ↗" : "Create account ↗"}
                    </button>
                    {message && <p className="inline-message">{message}</p>}
                </form>
                <button
                    className="mode-toggle"
                    onClick={() => {
                        setMode(mode === "signin" ? "create" : "signin");
                        setMessage("");
                    }}
                >
                    {mode === "signin"
                        ? "New around here? Create an account ↗"
                        : "Already a member? Sign in ↗"}
                </button>
            </div>
        </main>
    );
}

export function Legal({ kind }: { kind: "privacy" | "terms" }) {
    const privacy = kind === "privacy";
    return (
        <main className="legal-page">
            <PageIntro
                kicker="THE NECESSARY DETAILS"
                title={privacy ? "Privacy" : "Terms &"}
                accent={privacy ? "matters." : "conditions."}
                copy={
                    privacy
                        ? "A straightforward note about information and how we use it."
                        : "The basics of using this site and shopping with KORUA Shapes."
                }
            />
            <div className="legal-copy">
                <p className="eyebrow">LAST UPDATED / NOVEMBER 2026</p>
                <h2>{privacy ? "Your information" : "Shopping with us"}</h2>
                <p>
                    {privacy
                        ? "We use the information you choose to share to answer enquiries, fulfil orders and send the updates you subscribe to. We don’t sell personal information. You may ask us to access, correct or delete your information at any time."
                        : "Product prices and availability may change. An order is accepted when we confirm it. Delivery, payment and returns details are shown at checkout and on our shipping page."}
                </p>
                <h2>{privacy ? "Cookies & choices" : "Product information"}</h2>
                <p>
                    {privacy
                        ? "Essential storage keeps shopping features working, including your cart and saved shapes. You can control optional cookies through your browser settings."
                        : "We do our best to represent the colours and characteristics of each product accurately. Small differences can occur between screens and physical finishes."}
                </p>
                <h2>Questions?</h2>
                <p>
                    For questions about this page, email{" "}
                    <a href="mailto:info@koruashapes.com">
                        info@koruashapes.com
                    </a>{" "}
                    or visit our <Link to="/contact">contact page ↗</Link>.
                </p>
            </div>
        </main>
    );
}

export function NotFound() {
    return (
        <main className="not-found">
            <span className="eyebrow">A LITTLE OFF PISTE</span>
            <h1>
                That line
                <br />
                <i>ends here.</i>
            </h1>
            <p>This page isn’t on the map. Let’s find another way.</p>
            <Link className="button button-yellow" to="/">
                Back to the start ↗
            </Link>
        </main>
    );
}
