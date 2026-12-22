export default function FeatureCard({ number, title, description, icon }) {
    return (
        <article className="feature-card proposal-feature-card">
            {number && <span className="feature-number">{number}</span>}
            {icon && <span className="proposal-card-icon" aria-hidden="true">{icon}</span>}
            <h3>{title}</h3>
            <p>{description}</p>
        </article>
    );
}
