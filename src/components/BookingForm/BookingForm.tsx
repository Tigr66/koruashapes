import { useState, type FormEvent } from "react";
import "./BookingForm.css";

export type RequestKind = "group" | "private" | "service" | "contact";

type BookingFormProps = {
    kind: RequestKind;
    title?: string;
    intro?: string;
    submitLabel?: string;
};

const fieldConfig: Record<RequestKind, { label: string; type: "text" | "email" | "tel" | "select" | "textarea"; options?: string[]; placeholder?: string }[]> = {
    group: [
        { label: "Age group", type: "select", options: ["Adult · 18+", "Teen · 13–17", "Child · 5–12"] },
        { label: "Your level", type: "select", options: ["First time on skis", "Beginner · learning turns", "Confident · blue runs", "Advanced · all pistes"] },
        { label: "Preferred day", type: "text", placeholder: "e.g. Saturday, 14 December" },
    ],
    private: [
        { label: "Who’s joining?", type: "select", options: ["One skier", "Two skiers", "Family · 3–5 skiers"] },
        { label: "Your level", type: "select", options: ["First time on skis", "Beginner · learning turns", "Confident · blue runs", "Advanced · all pistes"] },
        { label: "Preferred day", type: "text", placeholder: "A date that works for you" },
    ],
    service: [
        { label: "Equipment", type: "select", options: ["Alpine skis", "Touring skis", "Junior skis", "Not sure yet"] },
        { label: "What does it need?", type: "select", options: ["Full tune · edges, base & wax", "Edge sharpening", "Base repair", "Hot wax", "Please inspect it"] },
        { label: "A few details", type: "textarea", placeholder: "Tell us what happened or what you’ve noticed" },
    ],
    contact: [
        { label: "How can we help?", type: "textarea", placeholder: "Write us a note and we’ll get back to you" },
    ],
};

export function BookingForm({ kind, title = "Let’s get you on snow.", intro, submitLabel = "Send request" }: BookingFormProps) {
    const [sent, setSent] = useState(false);
    const [error, setError] = useState("");

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const form = event.currentTarget;
        const values = Object.fromEntries(new FormData(form).entries());
        try {
            const existing: unknown = JSON.parse(localStorage.getItem("snow-school-requests") ?? "[]");
            const requests = Array.isArray(existing) ? existing : [];
            localStorage.setItem("snow-school-requests", JSON.stringify([
                ...requests,
                { ...values, kind, createdAt: new Date().toISOString() },
            ]));
            setSent(true);
            setError("");
            form.reset();
        } catch {
            setError("Your browser could not save the request. Please email hello@snowschool.kz.");
        }
    }

    return (
        <div className="booking-form-wrap">
            <div className="booking-form-heading">
                <span className="eyebrow">{kind === "service" ? "TALK TO THE WORKSHOP" : kind === "contact" ? "WE’RE HERE" : "A FEW DETAILS"}</span>
                <h2>{title}</h2>
                {intro && <p>{intro}</p>}
            </div>
            {sent ? (
                <div className="form-success" role="status">
                    <span className="success-mark">✓</span>
                    <div><b>Request saved.</b><p>Your details are stored in this browser. To reach the Snow School team, email hello@snowschool.kz and include your request.</p></div>
                    <button type="button" className="text-button" onClick={() => setSent(false)}>Send another request ↗</button>
                </div>
            ) : (
                <form className="booking-form" onSubmit={submit}>
                    <div className="form-grid">
                        <label className="form-field">Full name<input name="name" type="text" autoComplete="name" placeholder="Your name" required /></label>
                        <label className="form-field">Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
                        <label className="form-field">Phone number<input name="phone" type="tel" autoComplete="tel" placeholder="+7 ___ ___ __ __" required /></label>
                        {fieldConfig[kind].map((field) => (
                            <label key={field.label} className={`form-field ${field.type === "textarea" ? "form-field-wide" : ""}`}>
                                {field.label}
                                {field.type === "select" ? (
                                    <select name={field.label} required defaultValue=""><option value="" disabled>Choose one</option>{field.options?.map((option) => <option key={option}>{option}</option>)}</select>
                                ) : field.type === "textarea" ? (
                                    <textarea name={field.label} rows={3} placeholder={field.placeholder} required />
                                ) : (
                                    <input name={field.label} type={field.type} placeholder={field.placeholder} required={kind !== "group" || field.label !== "Preferred day"} />
                                )}
                            </label>
                        ))}
                    </div>
                    <div className="form-submit-row"><span>We’ll reply within one working day.</span><button className="button button-yellow" type="submit">{submitLabel} <span aria-hidden="true">↗</span></button></div>
                    {error && <p className="form-error" role="alert">{error}</p>}
                </form>
            )}
        </div>
    );
}
