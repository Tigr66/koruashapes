import { Link } from "react-router-dom";
import { BookingForm } from "@/components";
import { appRoutes } from "@/routes/app-routes";

export function ContactPage() {
    return (
        <main className="inner-page contact-page">
            <section className="contact-intro section-pad"><span className="eyebrow">QUESTIONS, PLANS, HELLO</span><h1>Let’s talk<br /><i>mountains.</i></h1><p>Not sure which lesson to choose? Need a tune before the weekend? Our team can help you get the details right.</p></section>
            <section className="contact-layout section-pad"><div className="contact-sidebar"><div className="contact-block"><span className="eyebrow">WRITE US</span><a href="mailto:hello@snowschool.kz">hello@snowschool.kz ↗</a><p>We usually reply within one working day.</p></div><div className="contact-block"><span className="eyebrow">MEET US ON THE MOUNTAIN</span><b>Shymbulak Ski Resort</b><p>Meet at the resort base. We’ll share the exact meeting point when your lesson is confirmed.</p><a className="text-link" href="https://maps.google.com/?q=Shymbulak+Ski+Resort" target="_blank" rel="noreferrer">Open resort map ↗</a></div><div className="contact-block"><span className="eyebrow">LESSON QUESTIONS?</span><p>Tell us your dates, experience and who’s coming. We’ll help you make a plan that fits.</p><Link className="text-link" to={appRoutes.FAQ}>Read the common questions ↗</Link></div></div><BookingForm kind="contact" title="What’s on your mind?" intro="Send us a note about lessons, the workshop or getting here. We’ll be in touch soon." submitLabel="Send a message" /></section>
            <section className="contact-bottom"><span>SHYMBULAK · ALMATY · KAZAKHSTAN</span><span>WINTER SEASON · DAILY ON SNOW</span><Link to={appRoutes.GROUP}>Plan a lesson ↗</Link></section>
        </main>
    );
}
