import { Link } from "react-router-dom";
import { photos } from "@/pages/Store/photos";
import { appRoutes } from "@/routes/app-routes";

const instructors = [
    { name: "Aida Kassenova", role: "Kids & first turns", focus: "Patient coaching · Early progression", image: photos.group.src, alt: "A skier beginning a lesson with their group" },
    { name: "Daniyar Sadykov", role: "Carving & technique", focus: "Movement · Confidence on steeper pistes", image: photos.private.src, alt: "A skier carving down an open mountain" },
    { name: "Mila Orlova", role: "Family & private coaching", focus: "All ages · A day that fits your crew", image: photos.detail.src, alt: "Skier moving through a snowy forest" },
];

export function InstructorsPage() {
    return (
        <main className="inner-page instructors-page">
            <section className="instructors-intro section-pad"><span className="eyebrow">THE PEOPLE BEHIND THE TURNS</span><h1>Good teachers<br />make <i>good days.</i></h1><div className="instructors-intro-bottom"><p>Our instructors know the mountain, remember what it felt like to start and care about the small wins that make the next run better.</p><span>MEET YOUR MOUNTAIN PEOPLE / ALMATY</span></div></section>
            <section className="instructor-roster section-pad"><div className="instructor-grid">{instructors.map((person, index) => <article className="instructor-card" key={person.name}><div className="instructor-photo"><img src={person.image} alt={person.alt} loading="lazy" /><span>0{index + 1}</span></div><div className="instructor-info"><span>{person.role}</span><h2>{person.name}</h2><p>{person.focus}</p></div></article>)}</div></section>
            <section className="instructor-note"><div className="instructor-note-image"><img src={photos.lift.src} alt={photos.lift.alt} loading="lazy" /></div><div><span className="eyebrow">A GOOD MATCH MATTERS</span><h2>Find the coach<br />for <i>your kind of day.</i></h2><p>Tell us your age, experience and what you hope to get from the lesson. We’ll match you with someone who makes you feel at ease and knows how to help you move forward.</p><Link className="text-link" to={appRoutes.CONTACT}>Talk with our team <span>↗</span></Link></div></section>
            <section className="home-final-cta instructors-cta"><span className="eyebrow">LET’S MAKE A PLAN</span><h2>Your next run<br /><i>starts here.</i></h2><div><Link className="button button-dark" to={appRoutes.GROUP}>Find a group lesson ↗</Link><Link className="button button-outline" to={appRoutes.PRIVATE}>Book private coaching ↗</Link></div></section>
        </main>
    );
}
