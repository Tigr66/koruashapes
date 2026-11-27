import { Link } from "react-router-dom";
import { BookingForm, ProgramCard } from "@/components";
import { lessonPrograms } from "@/pages/Store/catalog";
import { photos } from "@/pages/Store/photos";
import { appRoutes } from "@/routes/app-routes";

export function GroupLessonsPage() {
    return (
        <main className="inner-page group-page">
            <section className="editorial-hero group-editorial-hero">
                <div className="editorial-copy"><span className="eyebrow">LEARN TOGETHER · ALMATY</span><h1>Find your<br /><i>people.</i></h1><p>Small groups, good coaching and a lot more confidence by the end of the day. We teach the person, not just the turn.</p><a className="button button-yellow" href="#group-booking">Join a group <span>↘</span></a></div>
                <figure><img src={photos.group.src} alt={photos.group.alt} fetchPriority="high" /><figcaption><span>01 / LEARNING SIDE BY SIDE</span><a href={photos.group.source} target="_blank" rel="noreferrer">Photo ↗</a></figcaption></figure>
                <span className="editorial-coordinate">A GOOD DAY TO BEGIN / 43°07′ N</span>
            </section>
            <section className="lesson-facts section-pad">
                <div className="section-heading"><div><span className="eyebrow">A PLACE IN THE GROUP</span><h2>Better turns.<br /><i>Better together.</i></h2></div><p>We keep groups small and match every skier by age and ability. That means more useful feedback, more time moving and no one left behind.</p></div>
                <div className="facts-grid"><article><span>01</span><b>Up to 6 skiers</b><p>Small enough to keep the lesson personal and the pace comfortable.</p></article><article><span>02</span><b>Kids & adults</b><p>Separate groups for little skiers, teens and grown-ups.</p></article><article><span>03</span><b>All first turns welcome</b><p>From the first glide to linking turns across the whole piste.</p></article><article><span>04</span><b>2 hours on snow</b><p>A focused session with a little room to breathe between runs.</p></article></div>
            </section>
            <section className="group-programs section-pad"><div className="section-heading"><div><span className="eyebrow">PICK YOUR STARTING POINT</span><h2>A group for<br /><i>your level.</i></h2></div><p>Not sure where you fit? Tell us a bit about your experience when you book. We’ll help you find the right crew.</p></div><div className="program-grid">{lessonPrograms.filter((program) => program.route === appRoutes.GROUP).map((program) => <ProgramCard key={program.id} program={program} />)}</div><Link className="inline-help-link" to={appRoutes.CONTACT}>Need help choosing? Talk to our team ↗</Link></section>
            <section className="schedule-band"><div><span className="eyebrow">THE DAILY RHYTHM</span><h2>Meet. Warm up.<br /><i>Find your flow.</i></h2></div><ol><li><span>09:30</span><div><b>Meet your instructor</b><p>Base station meeting point · equipment check</p></div></li><li><span>09:45</span><div><b>Easy warm-up runs</b><p>Get comfortable, set a goal, find the pace</p></div></li><li><span>10:00</span><div><b>Two hours on snow</b><p>Small group coaching · a short break included</p></div></li></ol><small>Meeting times shift with the lift schedule. We’ll confirm the details before your lesson.</small></section>
            <section className="booking-section section-pad" id="group-booking"><BookingForm kind="group" title="Save your place in the group." intro="Tell us who’s coming and when you’d like to ski. We’ll confirm your level, meeting time and what to bring." submitLabel="Request a group place" /></section>
            <section className="cross-link-strip"><span>Looking for a more personal pace?</span><Link to={appRoutes.PRIVATE}>Explore private lessons ↗</Link></section>
        </main>
    );
}
