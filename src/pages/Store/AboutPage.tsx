import { Link } from "react-router-dom";
import { photos } from "@/pages/Store/photos";
import { appRoutes } from "@/routes/app-routes";

export function AboutPage() {
    return (
        <main className="inner-page about-page">
            <section className="about-opening section-pad"><span className="eyebrow">A SCHOOL FOR THE DAYS THAT STAY WITH YOU</span><h1>We’re here<br />for the <i>feeling.</i></h1><p>A quiet lift ride. A first turn that finally clicks. The kind of day that makes you want to stay for one more run.</p><span className="about-opening-index">SNOW SCHOOL / EST. ON THE MOUNTAIN</span></section>
            <figure className="about-wide-image"><img src={photos.hero.src} alt={photos.hero.alt} loading="lazy" /><figcaption><span>THE MOUNTAIN DOES THE TALKING</span><a href={photos.hero.source} target="_blank" rel="noreferrer">Photo ↗</a></figcaption></figure>
            <section className="about-story section-pad"><div><span className="eyebrow">OUR POINT OF VIEW</span><h2>Good skiing<br />is learned <i>together.</i></h2></div><div className="about-story-copy"><p>Snow School grew from a simple idea: the best ski days don’t belong to experts alone. They happen when someone meets you where you are, shares what they know and gives you space to find your own way.</p><p>We’re a local team, shaped by the mountains around Almaty. We teach children finding their feet, adults taking a first lesson and skiers ready to make the next step feel natural.</p><p>We care for equipment, too. A properly tuned ski is easier to trust — and a little more ready for wherever the day takes you.</p></div></section>
            <section className="about-values"><article><span>01 / MAKE SPACE</span><h3>For the first-timer<br />and the next level.</h3><p>We take every starting point seriously. Learning has no one right pace.</p></article><article><span>02 / STAY CURIOUS</span><h3>Ask better questions.<br />Find better answers.</h3><p>Thoughtful coaching starts with listening and changes with the snow.</p></article><article><span>03 / CARE FOR IT</span><h3>Good gear makes<br />good days.</h3><p>We believe looking after your skis is part of looking after your time on snow.</p></article></section>
            <section className="about-place"><img src={photos.lift.src} alt={photos.lift.alt} loading="lazy" /><div><span className="eyebrow">OUR MOUNTAIN</span><h2>Shymbulak.<br />Right <i>here.</i></h2><p>Above Almaty, the mountain is close enough for a morning lesson and wide enough to keep discovering. We meet at the resort base and help you find your way from there.</p><Link className="text-link" to={appRoutes.CONTACT}>Get in touch before you go <span>↗</span></Link></div></section>
            <section className="about-cta"><span className="eyebrow">COME AS YOU ARE</span><h2>There’s a place<br />for you <i>up here.</i></h2><Link className="button button-yellow" to={appRoutes.GROUP}>Find your first lesson ↗</Link></section>
        </main>
    );
}
