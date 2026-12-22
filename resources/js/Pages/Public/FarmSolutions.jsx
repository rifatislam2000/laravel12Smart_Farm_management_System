import { Link } from "@inertiajs/react";
import PublicLayout from "../../Layouts/PublicLayout";

export default function FarmSolutions() {
    const solutions = [
        ["Dairy farms", "Production records, animal health and daily milk collection in one clear workspace.", "Dairy"],
        ["Livestock farms", "Track herds, breeding schedules, feed plans and individual medical history.", "Livestock"],
        ["Poultry farms", "Monitor flock groups, feed use, output and operating expenses.", "Poultry"],
        ["Mixed farms", "Coordinate multiple farm activities through connected operational modules.", "Mixed"],
    ];

    return (
        <PublicLayout>
            <section className="inner-hero compact">
                <div className="container text-center">
                    <span className="page-eyebrow">FARM SOLUTIONS</span>
                    <h1>Built around your type of farm.</h1>
                    <p>Flexible management for dairy, livestock, poultry and mixed operations.</p>
                </div>
            </section>
            <section className="page-section">
                <div className="container">
                    <div className="row g-4">
                        {solutions.map(([title, text, label]) => (
                            <div className="col-md-6" key={title}>
                                <article className="solution-card">
                                    <span>{label}</span>
                                    <h2>{title}</h2>
                                    <p>{text}</p>
                                    <Link href="/contact">Discuss this solution →</Link>
                                </article>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
