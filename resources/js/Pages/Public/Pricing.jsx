import PublicLayout from "./PublicLayout";
import { Link } from "@inertiajs/react";

export default function Pricing() {
    const plans = [
        {
            name: "Starter",
            price: "৳1,499",
            description: "For small farms beginning digital operations.",
            features: ["Animal records", "Daily milk tracking", "Basic reports", "Single user"],
        },
        {
            name: "Growth",
            price: "৳3,499",
            description: "For growing farms that need a complete overview.",
            features: ["All Starter features", "Employee management", "Feed and health records", "Up to 10 users"],
            popular: true,
        },
        {
            name: "Enterprise",
            price: "Custom",
            description: "For large farms requiring tailored support.",
            features: ["Everything in Growth", "Multiple locations", "Custom reports", "Priority support"],
        },
    ];
    return (
        <PublicLayout>
            <section className="inner-hero compact">
                <div className="container text-center">
                    <span className="page-eyebrow">SIMPLE PRICING</span>
                    <h1>Choose the right plan for your farm.</h1>
                    <p>Flexible packages for every stage of farm growth.</p>
                </div>
            </section>
            <section className="page-section">
                <div className="container">
                    <div className="row g-4 align-items-stretch">
                        {plans.map((plan) => (
                            <div className="col-lg-4" key={plan.name}>
                                <article className={`pricing-card ${plan.popular ? "popular" : ""}`}>
                                    {plan.popular && <span className="popular-label">MOST POPULAR</span>}
                                    <h2>{plan.name}</h2>
                                    <div className="price">{plan.price}<small>{plan.price !== "Custom" ? "/month" : ""}</small></div>
                                    <p>{plan.description}</p>
                                    <ul>
                                        {plan.features.map((feature) => <li key={feature}><span>✓</span>{feature}</li>)}
                                    </ul>
                                    <Link href="/contact" className={plan.popular ? "btn btn-farm w-100" : "btn btn-farm-outline w-100"}>
                                        {plan.name === "Enterprise" ? "Contact sales" : "Get started"}
                                    </Link>
                                </article>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
