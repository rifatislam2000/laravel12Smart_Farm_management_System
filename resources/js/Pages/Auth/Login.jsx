import { Link } from "@inertiajs/react";

export default function Login() {
    return (
        <main className="login-page">
            <div className="login-panel">
                <Link className="public-brand" href="/">
                    <span className="brand-mark" aria-hidden="true">S</span>
                    <span>Smart<span>Farm</span></span>
                </Link>
                <div className="login-heading">
                    <span>WELCOME BACK</span>
                    <h1>Sign in to your account</h1>
                    <p>Manage your farm operations from one dashboard.</p>
                </div>
                <form onSubmit={(event) => event.preventDefault()}>
                    <div className="mb-3">
                        <label htmlFor="login-email">Email address</label>
                        <input id="login-email" type="email" className="form-control" placeholder="name@example.com" required />
                    </div>
                    <div className="mb-2">
                        <label htmlFor="login-password">Password</label>
                        <input id="login-password" type="password" className="form-control" placeholder="Enter your password" required />
                    </div>
                    <div className="d-flex justify-content-between align-items-center mb-4">
                        <label className="login-check"><input type="checkbox" /> Remember me</label>
                        <a href="#forgot">Forgot password?</a>
                    </div>
                    <Link href="/admin/dashboard" className="btn btn-farm btn-lg w-100">Sign in</Link>
                </form>
                <div className="login-footer"><Link href="/">← Back to website</Link></div>
            </div>
        </main>
    );
}
