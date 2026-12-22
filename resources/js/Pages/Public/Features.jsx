import PublicLayout from "./PublicLayout";
import { Link } from "@inertiajs/react";

const features = [
    ["Animal Management", "Central records for livestock, groups, breeding and individual profiles.", "01"],
    ["Milk Production", "Daily collection records, output history and clear production summaries.", "02"],
    ["Feed Management", "Inventory planning, feed schedules and consumption monitoring.", "03"],
    ["Health Management", "Vaccination, treatment, medication and veterinary visit records.", "04"],
    ["Employee Management", "Team records, roles, attendance and work assignments.", "05"],
    ["Sales & Reports", "Sales records, profit summaries and useful downloadable reports.", "06"],
];

export default function Features() {
    return (
        <PublicLayout>
            <section className="inner-hero compact">
                <div className="container text-center">
                    <span className="page-eyebrow">PLATFORM FEATURES</span>
                    <h1>One system. Every operation.</h1>
                    <p>Connected tools designed around the way modern farms work.</p>
                </div>
            </section>
            <section className="page-section">
                <div className="container">
                    <div className="row g-4">
                        {features.map(([title, text, number]) => (
                            <div className="col-md-6 col-lg-4" key={title}>
                                <article className="feature-card feature-card-large">
                                    <span className="feature-number">{number}</span>
                                    <h3>{title}</h3>
                                    <p>{text}</p>
                                </article>
                            </div>
                        ))}
                    </div>
                    <div className="cta-band">
                        <div><span>READY TO GET STARTED?</span><h2>Put every farm activity in one place.</h2></div>
                        <Link href="/pricing" className="btn btn-farm">View plans</Link>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
