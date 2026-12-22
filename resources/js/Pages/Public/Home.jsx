
import { Link } from "@inertiajs/react";
import PublicLayout from "../../Layouts/PublicLayout";
import FeatureCard from "../../Components/Public/FeatureCard";

export default function Home() {
    return (
        <PublicLayout>
            <section className="hero-section">
                <div className="container">
                    <div className="row align-items-center g-5">
                        <div className="col-lg-7">
                            <span className="hero-eyebrow">SMART AGRICULTURE PLATFORM</span>
                            <h1>Manage your farm with confidence.</h1>
                            <p className="hero-copy">
                                Monitor livestock, milk production, employees, feed, health,
                                and sales from one simple, dependable workspace.
                            </p>
                            <div className="d-flex flex-wrap gap-3">
                                <Link href="/admin/dashboard" className="btn btn-farm btn-lg">
                                    Explore Dashboard
                                </Link>
                                <a href="#features" className="btn btn-farm-outline btn-lg">
                                    View Features
                                </a>
                            </div>
                        </div>

                        <div className="col-lg-5">
                            <div className="hero-panel">
                                <div className="hero-panel-header">
                                    <div>
                                        <span className="panel-label">Farm overview</span>
                                        <strong>Today</strong>
                                    </div>
                                    <span className="status-dot">Live</span>
                                </div>
                                <div className="hero-stat-grid">
                                    <div>
                                        <span>Animals</span>
                                        <strong>128</strong>
                                    </div>
                                    <div>
                                        <span>Milk today</span>
                                        <strong>245 L</strong>
                                    </div>
                                    <div>
                                        <span>Employees</span>
                                        <strong>12</strong>
                                    </div>
                                    <div>
                                        <span>Monthly profit</span>
                                        <strong>৳78.5k</strong>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="features-section" id="features">
                <div className="container">
                    <div className="section-heading">
                        <span>Everything in one place</span>
                        <h2>Core farm management</h2>
                        <p>Built for clear daily operations and informed decisions.</p>
                    </div>

                    <div className="row g-4">
                        {[
                            ["01", "Animal Management", "Track animals, groups, breeding and complete farm records."],
                            ["02", "Milk Production", "Record output and monitor daily production performance."],
                            ["03", "Feed Management", "Plan inventory and manage daily feeding schedules."],
                            ["04", "Health Management", "Keep medical records and treatments organized."],
                            ["05", "Employee Management", "Manage staff information, roles and assignments."],
                            ["06", "Sales & Reports", "Review transactions and generate clear summaries."],
                        ].map(([number, title, description]) => (
                            <div className="col-md-6 col-lg-4" key={title}>
                                <FeatureCard number={number} title={title} description={description} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="home-section section-muted" id="farm-types">
                <div className="container">
                    <div className="section-heading text-center mx-auto">
                        <span>Designed for every farm</span>
                        <h2>Solutions for different farm types</h2>
                    </div>
                    <div className="row g-4">
                        {[
                            ["Dairy", "Dairy & milk collection", "Monitor cattle health, milking cycles and daily production."],
                            ["Livestock", "Cattle & livestock", "Manage animal profiles, breeding, feed and medical history."],
                            ["Poultry", "Poultry farms", "Track flocks, feed consumption, production and operational costs."],
                            ["Mixed", "Mixed farms", "Coordinate multiple operations with a unified management system."],
                        ].map(([short, title, description], index) => (
                            <div className="col-sm-6 col-lg-3" key={title}>
                                <article className="farm-type-card">
                                    <span className="farm-type-mark">0{index + 1}</span>
                                    <span className="farm-type-short">{short}</span>
                                    <h3>{title}</h3>
                                    <p>{description}</p>
                                    <Link href="/farm-solutions">Explore solution →</Link>
                                </article>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="home-section">
                <div className="container">
                    <div className="row g-5 align-items-center">
                        <div className="col-lg-5">
                            <span className="section-label">WHY CHOOSE SMARTFARM</span>
                            <h2 className="page-title">One platform for a stronger farm operation.</h2>
                            <p className="body-copy">
                                Make reliable decisions with complete records, clear summaries and
                                simple daily workflows for every member of your team.
                            </p>
                            <Link href="/about" className="btn btn-farm mt-2">Learn about SmartFarm</Link>
                        </div>
                        <div className="col-lg-7">
                            <div className="why-grid">
                                {[
                                    ["Centralized data", "All farm records remain available in one organized workspace."],
                                    ["Real-time overview", "Understand production and operations without scattered reports."],
                                    ["Secure records", "Keep sensitive farm and business information properly managed."],
                                    ["Actionable reports", "Turn everyday activity into clear performance summaries."],
                                ].map(([title, text], index) => (
                                    <article key={title}>
                                        <span>0{index + 1}</span>
                                        <h3>{title}</h3>
                                        <p>{text}</p>
                                    </article>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="home-section section-muted" id="how-it-works">
                <div className="container">
                    <div className="section-heading text-center mx-auto">
                        <span>HOW IT WORKS</span>
                        <h2>Start managing in three simple steps</h2>
                    </div>
                    <div className="process-grid">
                        {[
                            ["01", "Create your account", "Set up your farm profile and choose the modules you need."],
                            ["02", "Add farm data", "Register animals, employees, inventory and daily production."],
                            ["03", "Monitor and grow", "Use dashboards and reports to plan the next best action."],
                        ].map(([number, title, text]) => (
                            <article key={title}>
                                <span>{number}</span>
                                <h3>{title}</h3>
                                <p>{text}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="home-section" id="pricing">
                <div className="container">
                    <div className="section-heading text-center mx-auto">
                        <span>PRICING PLANS</span>
                        <h2>Flexible plans for every stage</h2>
                    </div>
                    <div className="row g-4">
                        {[
                            ["Starter", "৳1,499", "Small and new farms", ["Animal records", "Milk tracking", "Basic reports"]],
                            ["Growth", "৳3,499", "Growing operations", ["All Starter features", "Employee management", "Health and feed records"]],
                            ["Enterprise", "Custom", "Large or multi-location farms", ["Custom setup", "Advanced reports", "Priority support"]],
                        ].map(([name, price, description, features], index) => (
                            <div className="col-lg-4" key={name}>
                                <article className={`pricing-card home-pricing-card ${index === 1 ? "popular" : ""}`}>
                                    {index === 1 && <span className="popular-label">MOST POPULAR</span>}
                                    <h3>{name}</h3>
                                    <div className="price">{price}<small>{index < 2 ? "/month" : ""}</small></div>
                                    <p>{description}</p>
                                    <ul>{features.map((feature) => <li key={feature}><span>✓</span>{feature}</li>)}</ul>
                                    <Link href="/pricing" className={index === 1 ? "btn btn-farm w-100" : "btn btn-farm-outline w-100"}>View plan</Link>
                                </article>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="home-section section-muted" id="testimonials">
                <div className="container">
                    <div className="section-heading text-center mx-auto">
                        <span>TESTIMONIALS</span>
                        <h2>Trusted by farm operators</h2>
                    </div>
                    <div className="row g-4">
                        {[
                            ["SmartFarm helped us organize animal and milk records in one place. Daily reporting is now much faster.", "Rafiq Hasan", "Dairy Farm Owner"],
                            ["Our team can see tasks and production records clearly. It has made communication more reliable.", "Nusrat Jahan", "Farm Manager"],
                            ["The simple dashboard gives us a useful overview every morning before work begins.", "Mahmudul Islam", "Mixed Farm Operator"],
                        ].map(([quote, name, role]) => (
                            <div className="col-lg-4" key={name}>
                                <article className="testimonial-card">
                                    <span className="quote-mark">“</span>
                                    <p>{quote}</p>
                                    <div><strong>{name}</strong><small>{role}</small></div>
                                </article>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="home-contact" id="contact">
                <div className="container">
                    <div className="home-contact-inner">
                        <div>
                            <span>READY TO IMPROVE YOUR FARM?</span>
                            <h2>Let’s build a smarter farm together.</h2>
                        </div>
                        <div className="d-flex gap-3 flex-wrap">
                            <Link href="/contact" className="btn btn-light btn-lg">Contact Us</Link>
                            <Link href="/login" className="btn btn-farm-light btn-lg">Login</Link>
                        </div>
                    </div>
                </div>
            </section>

        </PublicLayout>
    );
}
