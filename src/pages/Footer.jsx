

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">
                {/* Column 1: Brand Info */}
                <div className="footer-col">
                    <h3 className="footer-logo">Muhammad Saghar</h3>
                    <p className="footer-desc">
                        Full stack Develpment with AI Intigration
                    </p>
                </div>

                {/* Column 2: Quick Links */}
                <div className="footer-col">
                    <h4 className="footer-heading">Quick Links</h4>
                    <ul className="footer-links">
                        <li><a href="#home">Home</a></li>
                        <li><a href="#about">About Us</a></li>
                        <li><a href="#services">Services</a></li>
                        <li><a href="#privacy">Privacy Policy</a></li>
                    </ul>
                </div>

                {/* Column 3: Address & Contact */}
                <div className="footer-col">
                    <h4 className="footer-heading">Contact Info</h4>
                    <p className="footer-contact-item">
                        📍 District Multan,Punjab, Pakistan
                    </p>
                    <p className="footer-contact-item">
                        📞 <a href="tel:+923001234567">+92 308 6022572</a>
                    </p>
                    <p className="footer-contact-item">
                        ✉️ <a href="mailto:saghirtech4@gmail.com">saghirtech4@gmail.com</a>
                    </p>
                </div>
            </div>

            {/* Bottom Copyright */}
            <div className="footer-bottom">
                <p>© 2026 Your Brand. All rights reserved.</p>
            </div>
        </footer>
    );
}