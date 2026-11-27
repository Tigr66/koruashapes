import "./ProductCard.css";
import { Link } from "react-router-dom";
import type { LessonProgram } from "@/pages/Store/page-types";

export function ProgramCard({ program }: { program: LessonProgram }) {
    return (
        <article className="program-card">
            <Link className="program-image" to={program.route} aria-label={`Explore ${program.title}`}>
                <img src={program.image} alt={program.imageAlt} loading="lazy" />
                <span className="program-number">{program.number}</span>
                <span className="program-arrow" aria-hidden="true">↗</span>
            </Link>
            <div className="program-meta">
                <div className="program-meta-top"><span>{program.audience}</span><span>{program.duration}</span></div>
                <Link to={program.route} className="program-name">{program.title}<span aria-hidden="true"> ↗</span></Link>
                <div className="program-meta-bottom"><span>{program.level}<br />{program.note}</span><strong>{program.price}</strong></div>
            </div>
        </article>
    );
}
