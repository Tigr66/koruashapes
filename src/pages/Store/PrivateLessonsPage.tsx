import { Link } from "react-router-dom";
import { BookingForm } from "@/components";
import { photos } from "@/pages/Store/photos";
import { appRoutes } from "@/routes/app-routes";

export function PrivateLessonsPage() {
    return (
        <main className="inner-page private-page">
            <section className="private-intro section-pad"><span className="eyebrow">PRIVATE COACHING · YOUR MOUNTAIN DAY</span><h1>One coach.<br />Your <i>own line.</i></h1><div className="private-intro-bottom"><p>Move at your pace, follow your curiosity and work on the things that matter to you. Private coaching gives the day room to become your own.</p><a href="#private-booking" className="button button-yellow">Plan a private lesson ↘</a></div><span className="private-vertical-note">PERSONAL COACHING / 01—04</span></section>
            <section className="private-photo"><img src={photos.private.src} alt={photos.private.alt} fetchPriority="high" /><div><span>YOUR PACE, YOUR PROGRESSION</span><a href={photos.private.source} target="_blank" rel="noreferrer">Photo ↗</a></div></section>
            <section className="private-method section-pad"><div className="private-method-lead"><span className="eyebrow">A DAY BUILT AROUND YOU</span><h2>Good coaching<br />starts with <i>listening.</i></h2></div><div className="private-method-list"><article><span>01</span><div><h3>Tell us what you want</h3><p>First day ever, confidence on steeper runs or a smoother carve — your instructor plans for your goal.</p></div></article><article><span>02</span><div><h3>Find your own rhythm</h3><p>Move at a pace that feels right. Pause when you need to, repeat a run, take the long way around.</p></div></article><article><span>03</span><div><h3>Take it with you</h3><p>Clear, useful feedback you can remember after the lesson is over. Progress that belongs to you.</p></div></article></div></section>
            <section className="private-details"><div className="private-detail-image"><img src={photos.detail.src} alt={photos.detail.alt} loading="lazy" /></div><div className="private-detail-copy"><span className="eyebrow">WHO IT’S FOR</span><h2>Solo, side by side<br />or <i>all together.</i></h2><p>Book one skier, bring a friend or make it a family day. Your instructor will adapt the session to the group and keep the experience focused on skiing well.</p><div className="detail-price"><span>Private coaching · 2 hours</span><strong>from ₸45,000</strong></div><small>Lift pass and equipment are arranged separately. We’ll help you plan both.</small><Link className="text-link" to={appRoutes.INSTRUCTORS}>Meet the instructors <span>↗</span></Link></div></section>
            <section className="booking-section section-pad" id="private-booking"><BookingForm kind="private" title="Let’s plan your day." intro="Share a date, your experience and what you’d like to work on. We’ll match you with the right instructor." submitLabel="Ask about availability" /></section>
            <section className="cross-link-strip"><span>Prefer to learn alongside a small crew?</span><Link to={appRoutes.GROUP}>Explore group lessons ↗</Link></section>
        </main>
    );
}
