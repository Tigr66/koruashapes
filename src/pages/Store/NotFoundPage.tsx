import { Link } from "react-router-dom";
import { appRoutes } from "@/routes/app-routes";

export function NotFoundPage() {
    return (
        <main className="not-found-page">
            <span className="eyebrow">A LITTLE OFF PISTE</span>
            <h1>This trail<br /><i>ends here.</i></h1>
            <p>Let’s get you back to the mountain.</p>
            <Link className="button button-yellow" to={appRoutes.HOME}>Back to Snow School ↗</Link>
        </main>
    );
}
