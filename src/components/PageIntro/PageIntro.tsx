import "./PageIntro.css";
export function PageIntro({
    kicker,
    title,
    copy,
    accent,
}: {
    kicker: string;
    title: string;
    copy: string;
    accent?: string;
}) {
    return (
        <div className="page-intro">
            <span className="eyebrow">{kicker}</span>
            <h1>
                {title}
                {accent && (
                    <>
                        {" "}
                        <i>{accent}</i>
                    </>
                )}
            </h1>
            <p>{copy}</p>
        </div>
    );
}
