import PublicLayout from "./PublicLayout";
import { Link } from "@inertiajs/react";

export default function Services() {
    const services = [
        ["Daily Operations", "Manage the routines that keep your farm productive, from animal care to milk collection.", "01"],
        ["Farm Analytics", "Understand production trends, employee activity and monthly financial performance.", "02"],
        ["Health & Inventory", "Coordinate treatments and keep feed and supply records accurate and available.", "03"],
        ["Team Coordination", "Create consistent work assignments and maintain dependable staff records.", "04"],
    ];
    return (
        <PublicLayout>
            <section className="inner-hero compact">
                <div className="container text-center">
                    <span className="page-eyebrow">OUR SERVICES</span>
                    <h1>Practical support for daily operations.</h1>
                    <p>Choose the tools and processes your farm needs to operate with confidence.</p>
                </div>
            </section>
            <section className="page-section">
                <div className="container">
                    <div className="service-list">
                        {services.map(([title, text, number]) => (
                            <article className="service-row" key={title}>
                                <span>{number}</span>
                                <h2>{title}</h2>
                                <p>{text}</p>
                                <Link href="/contact" aria-label={`Learn more about ${title}`}>Learn more <b>→</b></Link>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
