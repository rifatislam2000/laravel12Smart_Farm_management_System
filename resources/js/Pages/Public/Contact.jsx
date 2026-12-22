import PublicLayout from "./PublicLayout";

export default function Contact() {
    return (
        <PublicLayout>
            <section className="inner-hero compact">
                <div className="container text-center">
                    <span className="page-eyebrow">CONTACT US</span>
                    <h1>Let’s discuss your farm needs.</h1>
                    <p>Send a message and our team will help you find the right solution.</p>
                </div>
            </section>
            <section className="page-section">
                <div className="container">
                    <div className="row g-5">
                        <div className="col-lg-5">
                            <span className="section-label">GET IN TOUCH</span>
                            <h2 className="page-title">We’re ready to help.</h2>
                            <div className="contact-details">
                                <div><span>Email</span><strong>hello@smartfarm.com</strong></div>
                                <div><span>Phone</span><strong>+880 1700 000 000</strong></div>
                                <div><span>Office</span><strong>Dhaka, Bangladesh</strong></div>
                            </div>
                        </div>
                        <div className="col-lg-7">
                            <form className="contact-form" onSubmit={(event) => event.preventDefault()}>
                                <div className="row g-3">
                                    <div className="col-md-6">
                                        <label htmlFor="contact-name">Full name</label>
                                        <input id="contact-name" name="name" className="form-control" placeholder="Your name" required />
                                    </div>
                                    <div className="col-md-6">
                                        <label htmlFor="contact-email">Email address</label>
                                        <input id="contact-email" name="email" type="email" className="form-control" placeholder="you@example.com" required />
                                    </div>
                                    <div className="col-12">
                                        <label htmlFor="contact-subject">Subject</label>
                                        <input id="contact-subject" name="subject" className="form-control" placeholder="How can we help?" required />
                                    </div>
                                    <div className="col-12">
                                        <label htmlFor="contact-message">Message</label>
                                        <textarea id="contact-message" name="message" className="form-control" rows="6" placeholder="Tell us about your farm..." required></textarea>
                                    </div>
                                    <div className="col-12">
                                        <button type="submit" className="btn btn-farm btn-lg">Send message</button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
