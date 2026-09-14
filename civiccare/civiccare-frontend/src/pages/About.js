import "../styles/About.css";

function About() {
    return (
        <div className="about-page">

            {/* Hero Section */}
            <section className="about-hero">

                <div className="about-hero-content">

                    <span className="about-label">
                        ABOUT CIVICCARE
                    </span>

                    <h1>
                        Making Civic Services
                        <br />
                        <span>Simple & Transparent</span>
                    </h1>

                    <p>
                        CivicCare provides a simple digital platform for
                        citizens to report public issues, track their progress,
                        and stay informed until the issue is resolved.
                    </p>

                </div>

                <div className="about-hero-visual">
                    <div className="hero-circle">
                        <div className="hero-icon">CC</div>
                    </div>
                </div>

            </section>


            {/* Why CivicCare */}
            <section className="why-section">

                <div className="section-heading">
                    <span>WHY CIVICCARE</span>

                    <h2>
                        Better communication between
                        <br />
                        citizens and civic administration
                    </h2>
                </div>

                <div className="why-grid">

                    <div className="why-card">
                        <div className="why-number">01</div>

                        <h3>Report Easily</h3>

                        <p>
                            Citizens can report public issues through a
                            centralized platform with the necessary details
                            and location information.
                        </p>
                    </div>


                    <div className="why-card">
                        <div className="why-number">02</div>

                        <h3>Track Transparently</h3>

                        <p>
                            Citizens can follow the progress of their
                            complaints and understand what happens at
                            every stage.
                        </p>
                    </div>


                    <div className="why-card">
                        <div className="why-number">03</div>

                        <h3>Resolve Efficiently</h3>

                        <p>
                            Administrators can organize, assign, monitor,
                            and resolve complaints through one system.
                        </p>
                    </div>

                </div>

            </section>


            {/* How It Works */}
            <section className="how-section">

                <div className="section-heading">
                    <span>HOW IT WORKS</span>

                    <h2>
                        From complaint to resolution
                    </h2>
                </div>

                <div className="process-flow">

                    <div className="process-item">
                        <div className="process-circle">01</div>
                        <h3>Report</h3>
                        <p>Citizen submits a complaint.</p>
                    </div>

                    <div className="process-line"></div>

                    <div className="process-item">
                        <div className="process-circle">02</div>
                        <h3>Review</h3>
                        <p>Administrator reviews the issue.</p>
                    </div>

                    <div className="process-line"></div>

                    <div className="process-item">
                        <div className="process-circle">03</div>
                        <h3>Assign</h3>
                        <p>Complaint is assigned to a department.</p>
                    </div>

                    <div className="process-line"></div>

                    <div className="process-item">
                        <div className="process-circle">04</div>
                        <h3>Resolve</h3>
                        <p>Issue is worked on and resolved.</p>
                    </div>

                    <div className="process-line"></div>

                    <div className="process-item">
                        <div className="process-circle">05</div>
                        <h3>Feedback</h3>
                        <p>Citizen can provide feedback.</p>
                    </div>

                </div>

            </section>


            {/* Features */}
            <section className="features-section">

                <div className="section-heading">
                    <span>CIVICCARE FEATURES</span>

                    <h2>
                        Everything in one place
                    </h2>
                </div>

                <div className="feature-grid">

                    <div className="feature-card">
                        <h3>Complaint Management</h3>
                        <p>
                            Manage civic complaints from registration
                            through resolution.
                        </p>
                    </div>

                    <div className="feature-card">
                        <h3>Department Assignment</h3>
                        <p>
                            Route complaints to the appropriate department
                            for action.
                        </p>
                    </div>

                    <div className="feature-card">
                        <h3>Complaint Tracking</h3>
                        <p>
                            Keep citizens informed about the current
                            complaint status.
                        </p>
                    </div>

                    <div className="feature-card">
                        <h3>Notifications</h3>
                        <p>
                            Provide important updates when actions are
                            performed on complaints.
                        </p>
                    </div>

                    <div className="feature-card">
                        <h3>History & Timeline</h3>
                        <p>
                            Maintain a clear record of important complaint
                            activities and status changes.
                        </p>
                    </div>

                    <div className="feature-card">
                        <h3>Analytics</h3>
                        <p>
                            Help administrators understand complaint
                            patterns through useful statistics.
                        </p>
                    </div>

                </div>

            </section>


            {/* Technology */}
            <section className="technology-section">

                <div className="technology-content">

                    <span>TECHNOLOGY</span>

                    <h2>
                        Built with modern web technologies
                    </h2>

                    <p>
                        CivicCare combines a React-based user interface
                        with a Java Spring Boot backend and MySQL database
                        to provide a structured and reliable complaint
                        management platform.
                    </p>

                    <div className="technology-list">

                        <span>React.js</span>
                        <span>Java</span>
                        <span>Spring Boot</span>
                        <span>Spring Data JPA</span>
                        <span>MySQL</span>
                        <span>REST API</span>

                    </div>

                </div>

            </section>


            {/* Footer */}
            <footer className="about-footer">
                <strong>CivicCare</strong>
                <span>Public issues, managed better.</span>
            </footer>

        </div>
    );
}

export default About;