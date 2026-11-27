import { Link } from "react-router-dom";
import { appRoutes } from "@/routes/app-routes";

const questions = [
    { q: "Do I need to have skied before?", a: "Not at all. Our beginner lessons are built for people who have never clipped into skis. Tell us it’s your first time and we’ll make sure you join the right group." },
    { q: "How do you place skiers into groups?", a: "We organise groups by age and experience. Groups stay small — up to six skiers — so your instructor can give everyone useful attention." },
    { q: "Can my child join a group lesson?", a: "Yes. We welcome young skiers from age five and place children in age-appropriate groups. Let us know their age and experience when you send a request." },
    { q: "What should I bring to a lesson?", a: "Warm, waterproof layers, gloves, goggles and a helmet. Skis, boots, poles and a lift pass are arranged separately; we’ll help you plan those before the day." },
    { q: "Are lift passes and equipment included?", a: "Lessons are priced for instruction. Lift passes and ski equipment are separate, so you can use your own gear or arrange rentals at the resort." },
    { q: "Can I book a private lesson for my family?", a: "Absolutely. Private coaching can be arranged for one skier, two people or a family group. Your instructor adapts the pace and focus to the people joining." },
    { q: "How long does ski service take?", a: "Hot wax and some edge services may be ready the same day. A full tune or base repair usually takes one to three days. We confirm the timing after looking at your skis." },
    { q: "Where do lessons meet?", a: "We meet at the Shymbulak resort base. Once we confirm your lesson, we’ll send a clear meeting point and arrival time." },
];

export function FAQPage() {
    return (
        <main className="inner-page faq-page">
            <section className="faq-intro section-pad"><span className="eyebrow">BEFORE YOU HEAD UP</span><h1>A few things<br />to <i>know.</i></h1><p>We’ve answered some common questions so you can spend less time planning and more time looking forward to the snow.</p></section>
            <section className="faq-list section-pad"><div className="faq-list-heading"><span className="eyebrow">THE DETAILS</span><span>08 QUESTIONS</span></div>{questions.map((item, index) => <details className="faq-item" key={item.q}><summary><span className="faq-index">0{index + 1}</span><b>{item.q}</b><span className="faq-toggle" aria-hidden="true">+</span></summary><p>{item.a}</p></details>)}</section>
            <section className="faq-help"><div><span className="eyebrow">STILL WONDERING?</span><h2>Ask a real<br /><i>mountain person.</i></h2></div><Link className="button button-yellow" to={appRoutes.CONTACT}>Get in touch ↗</Link></section>
        </main>
    );
}
