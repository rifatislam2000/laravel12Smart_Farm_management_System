import { Link } from "@inertiajs/react";
import PublicLayout from "./PublicLayout";

export default function About() {
    return (
        <PublicLayout>
            <section className="inner-hero">
                <div className="container">
                    <span className="page-eyebrow">ABOUT SMARTFARM</span>
                    <h1>Built for better farm decisions.</h1>
                    <p>We help farm teams replace scattered records with a clear, connected view of daily operations.</p>
                </div>
            </section>
            <section className="page-section">
                <div className="container">
                    <div className="row align-items-center g-5">
                        <div className="col-lg-6">
                            <span className="section-label">OUR PURPOSE</span>
                            <h2 className="page-title">Modern management for every part of the farm.</h2>
                            <p className="body-copy">
                                SmartFarm brings animal records, production, workforce, inventory,
                                health and sales into one practical system. The goal is simple:
                                save time, reduce uncertainty and help farm owners make informed decisions.
                            </p>
                        </div>
                        <div className="col-lg-6">
                            <div className="metric-grid">
                                <div><strong>128</strong><span>Animals tracked</span></div>
                                <div><strong>245 L</strong><span>Daily milk production</span></div>
                                <div><strong>12</strong><span>Active employees</span></div>
                                <div><strong>1</strong><span>Connected platform</span></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="page-section section-muted">
                <div className="container">
                    <div className="row g-4">
                        {[
                            ["01", "Clear records", "Keep reliable, organized information available whenever the team needs it."],
                            ["02", "Better planning", "Turn daily farm data into useful schedules and operational decisions."],
                            ["03", "Easy access", "Give your team a consistent workspace across every farm activity."],
                        ].map(([number, title, text]) => (
                            <div className="col-lg-4" key={title}>
                                <article className="feature-card"><span className="feature-number">{number}</span><h3>{title}</h3><p>{text}</p></article>
                            </div>
                        ))}
                    </div>
                    <div className="text-center mt-5">
                        <Link href="/contact" className="btn btn-farm">Talk to our team</Link>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
