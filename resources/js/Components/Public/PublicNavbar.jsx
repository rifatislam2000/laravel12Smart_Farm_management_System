import { Link, usePage } from "@inertiajs/react";

export default function PublicNavbar() {
    const { url } = usePage();
    const links = [
        ["Home", "/"],
        ["About", "/about"],
        ["Features", "/features"],
        ["Services", "/services"],
        ["Pricing", "/pricing"],
        ["Contact", "/contact"],
        ["Farm Solutions", "/farm-solutions"],
        ["Admin Login", "/login"],
    ];

    const isActive = (href) => href === "/" ? url === "/" : url.startsWith(href);

    return (
        <nav className="navbar navbar-expand-lg public-navbar" aria-label="Public navigation">
            <div className="container public-navbar-inner">
                <Link className="navbar-brand public-brand" href="/" aria-label="SmartFarm home">
                    <span className="brand-mark" aria-hidden="true">S</span>
                    <span>Smart<span>Farm</span></span>
                </Link>

                <div className="public-navbar-menu">
                    <div className="navbar-nav public-nav-links align-items-lg-center">
                        {links.map(([label, href]) => {
                            const active = isActive(href);

                            return (
                                <Link
                                    key={href}
                                    className={`nav-link public-nav-link ${active ? "active" : ""}`}
                                    href={href}
                                    aria-current={active ? "page" : undefined}
                                >
                                    {label}
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </div>
        </nav>
    );
}
