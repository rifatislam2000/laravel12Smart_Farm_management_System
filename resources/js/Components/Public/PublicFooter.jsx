import { Link } from "@inertiajs/react";

export default function PublicFooter() {
    return (
        <footer className="public-footer">
            <div className="container">
                <div className="row g-4">
                    <div className="col-lg-5">
                        <Link className="public-brand footer-brand" href="/">
                            <span className="brand-mark" aria-hidden="true">S</span>
                            <span>Smart<span>Farm</span></span>
                        </Link>
                        <p>A complete management platform for productive, organized and sustainable farms.</p>
                    </div>
                </div>
                <div className="footer-bottom">
                    <span>© 2026 SmartFarm. All rights reserved.</span>
                    <span>Smart Farm Management System</span>
                </div>
            </div>
        </footer>
    );
}
