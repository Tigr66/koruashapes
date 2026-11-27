import { Link } from "react-router-dom";
import { ProgramCard } from "@/components";
import { appRoutes } from "@/routes/app-routes";
import { lessonPrograms } from "@/pages/Store/catalog";
import { photos } from "@/pages/Store/photos";

export function HomePage() {
    return (
        <main>
            <section className="home-hero">
                <img className="home-hero-image" src={photos.hero.src} alt={photos.hero.alt} fetchPriority="high" />
                <div className="home-hero-shade" />
                <div className="home-hero-content">
                    <span className="eyebrow hero-eyebrow">A SKI SCHOOL FOR REAL LIFE</span>
                    <h1>Make room<br />for <i>the mountain.</i></h1>
                    <p>Learn to ski. Find your rhythm. Feel at home up here.</p>
                    <div className="hero-actions">
                        <Link className="button button-yellow" to={appRoutes.GROUP}>Find your lesson <span>↗</span></Link>
                        <Link className="hero-text-link" to={appRoutes.SERVICE}>Need your skis tuned? <span>↗</span></Link>
                    </div>
                </div>
                <div className="hero-bottomline"><span>SHYMBULAK · ALMATY</span><span>43°07′ N / 77°04′ E</span><a href={photos.hero.source} target="_blank" rel="noreferrer">Photo · Michael Fischer ↗</a></div>
                <a className="hero-scroll" href="#choose-your-day" aria-label="Scroll to choose your lesson">SCROLL TO EXPLORE <span>↓</span></a>
            </section>

            <section className="choice-section section-pad" id="choose-your-day">
                <div className="section-heading choice-heading">
                    <div><span className="eyebrow">TWO WAYS UP</span><h2>Your day.<br /><i>Your pace.</i></h2></div>
                    <p>New to skis or ready to sharpen your line? Start with the kind of day you want. We’ll take it from there.</p>
                </div>
                <div className="choice-grid">
                    <Link className="choice-card choice-group" to={appRoutes.GROUP}>
                        <img src={photos.group.src} alt={photos.group.alt} loading="lazy" />
                        <div className="choice-overlay" />
                        <div className="choice-label"><span>01 / WITH THE CREW</span><span>ADULTS · TEENS · KIDS</span></div>
                        <div className="choice-copy"><h3>Group<br />lessons</h3><p>Good company. Small groups. Progress you can feel.</p></div>
                        <span className="choice-cta">Explore group lessons <b>↗</b></span>
                    </Link>
                    <Link className="choice-card choice-private" to={appRoutes.PRIVATE}>
                        <img src={photos.private.src} alt={photos.private.alt} loading="lazy" />
                        <div className="choice-overlay" />
                        <div className="choice-label"><span>02 / YOUR OWN LINE</span><span>ONE-TO-ONE · FAMILY</span></div>
                        <div className="choice-copy"><h3>Private<br />lessons</h3><p>One instructor, all of their attention, entirely your pace.</p></div>
                        <span className="choice-cta">Explore private lessons <b>↗</b></span>
                    </Link>
                </div>
            </section>

            <section className="service-teaser">
                <div className="service-teaser-image"><img src={photos.service.src} alt={photos.service.alt} loading="lazy" /><span>THE WORKSHOP / 01</span></div>
                <div className="service-teaser-copy"><span className="eyebrow">A BETTER DAY STARTS BELOW</span><h2>Give your skis<br />a little <i>love.</i></h2><p>Edges, bases, structure and wax. Our workshop gets your skis ready for the snow you came for.</p><Link className="text-link" to={appRoutes.SERVICE}>Ski service & repair <span>↗</span></Link><small>Inspected by hand · Clear pricing · Ready when promised</small></div>
                <span className="service-stamp" aria-hidden="true">TUNED<br />FOR<br />TURNS</span>
            </section>

            <section className="program-section section-pad">
                <div className="section-heading"><div><span className="eyebrow">START WHERE YOU ARE</span><h2>Good turns<br />start <i>here.</i></h2></div><Link className="text-link" to={appRoutes.GROUP}>See all lessons <span>↗</span></Link></div>
                <div className="program-grid">{lessonPrograms.map((program) => <ProgramCard key={program.id} program={program} />)}</div>
            </section>

            <section className="mountain-note">
                <div className="mountain-note-image"><img src={photos.lift.src} alt={photos.lift.alt} loading="lazy" /><a href={photos.lift.source} target="_blank" rel="noreferrer">View photo ↗</a></div>
                <div className="mountain-note-copy"><span className="eyebrow">OUR KIND OF EXPERTISE</span><p className="oversize-quote">The mountain is for everyone. Learning should feel that way, too.</p><p>Snow School is a team of local instructors who believe good coaching starts with listening. No pressure. No shortcuts. Just thoughtful teaching, fresh air and the next turn.</p><Link className="text-link" to={appRoutes.ABOUT}>A little more about us <span>↗</span></Link></div>
                <span className="mountain-note-index">43°07′ N — 77°04′ E</span>
            </section>

            <section className="home-final-cta"><span className="eyebrow">THE MOUNTAIN IS WAITING</span><h2>See you <i>up there.</i></h2><div><Link className="button button-dark" to={appRoutes.GROUP}>Choose a group lesson ↗</Link><Link className="button button-outline" to={appRoutes.PRIVATE}>Talk private coaching ↗</Link></div></section>
        </main>
    );
}
