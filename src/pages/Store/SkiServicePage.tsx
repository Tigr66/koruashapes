import { Link } from "react-router-dom";
import { BookingForm } from "@/components";
import { photos } from "@/pages/Store/photos";
import { appRoutes } from "@/routes/app-routes";

const services = [
    { name: "Full tune", detail: "Base clean, edge sharpen, structure check and hot wax.", price: "₸18,000", time: "1–2 days" },
    { name: "Edge & wax", detail: "A clean, reliable edge and fresh all-temperature wax.", price: "₸12,000", time: "Same day" },
    { name: "Base repair", detail: "P-Tex repair and a level finish for everyday base damage.", price: "from ₸8,000", time: "1–3 days" },
    { name: "Hot wax", detail: "Hand-applied hot wax, matched to the day’s conditions.", price: "₸6,000", time: "Same day" },
];

export function SkiServicePage() {
    return (
        <main className="inner-page service-page">
            <section className="service-hero"><div className="service-hero-copy"><span className="eyebrow">THE SKI WORKSHOP · SHYMBULAK</span><h1>Take care<br />of your <i>edge.</i></h1><p>Good equipment doesn’t happen by accident. We tune, repair and prepare skis with the same care we bring to our own.</p><a className="button button-yellow" href="#service-request">Book a workshop visit ↘</a><span className="service-hero-note">SKIS ONLY · ALL MOUNTAIN & TOURING</span></div><div className="service-hero-image"><img src={photos.service.src} alt={photos.service.alt} fetchPriority="high" /><a href={photos.service.source} target="_blank" rel="noreferrer">Photo · Ostbacher Stern ↗</a></div></section>
            <section className="service-promise section-pad"><span className="eyebrow">THE DIFFERENCE IS IN THE DETAILS</span><p className="oversize-quote">A clean edge changes the way a ski feels. A good tune changes the whole day.</p><div className="service-promise-meta"><span>INSPECTED BY HAND</span><span>WORKED ON IN-HOUSE</span><span>READY WHEN PROMISED</span></div></section>
            <section className="service-menu section-pad"><div className="section-heading"><div><span className="eyebrow">WORKSHOP MENU</span><h2>Ready for<br /><i>what’s next.</i></h2></div><p>We’ll inspect your skis before work begins and agree on the service and price with you. No surprises at pickup.</p></div><div className="service-list">{services.map((service, index) => <article key={service.name}><span className="service-list-index">0{index + 1}</span><div><h3>{service.name}</h3><p>{service.detail}</p></div><span className="service-time">{service.time}</span><strong>{service.price}</strong></article>)}</div><p className="service-menu-note">Extensive damage and special requests are quoted after inspection. We’ll always confirm before starting.</p></section>
            <section className="service-process"><div className="service-process-heading"><span className="eyebrow">NO GUESSWORK</span><h2>Drop off.<br /><i>We take it from here.</i></h2></div><div className="service-steps"><article><span>01</span><b>Tell us what you need</b><p>Send a request or bring your skis to the workshop.</p></article><article><span>02</span><b>We inspect together</b><p>We’ll show you what we see and agree on the work.</p></article><article><span>03</span><b>Pick up, ready to ride</b><p>Your skis are finished, checked and ready for the next run.</p></article></div></section>
            <section className="service-quote"><div className="service-quote-image"><img src={photos.lift.src} alt={photos.lift.alt} loading="lazy" /></div><div><span className="eyebrow">A SMALL THING, DONE WELL</span><h2>Fresh wax.<br />Fresh <i>start.</i></h2><p>Need your skis ready for tomorrow? Ask us about same-day edge and wax service. We’ll let you know what’s possible before you make the trip.</p></div></section>
            <section className="booking-section section-pad" id="service-request"><BookingForm kind="service" title="Tell us about your skis." intro="Choose what your equipment needs and we’ll get back to you with a workshop time and a clear estimate." submitLabel="Request ski service" /></section>
            <section className="cross-link-strip"><span>Need a coach to go with that tune?</span><Link to={appRoutes.PRIVATE}>Find your private instructor ↗</Link></section>
        </main>
    );
}
