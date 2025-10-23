import logoUrl from '../assets/logo.png'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="cta-section">
        <div className="container">
          <h2 className="cta-title">Ready to Start Your Franchise Journey?</h2>
          <p className="cta-subtitle">
            Join thousands of successful entrepreneurs who discovered their perfect franchise opportunity with Royal Franchise.
          </p>
          
          <div className="stats">
            <div className="stat">
              <span className="stat-icon">CLIENTS</span>
              <span className="stat-value">10,000+</span>
              <span className="stat-label">Entrepreneurs Helped</span>
            </div>
            <div className="stat">
              <span className="stat-icon">BRANDS</span>
              <span className="stat-value">500+</span>
              <span className="stat-label">Franchise Brands</span>
            </div>
            <div className="stat">
              <span className="stat-icon">SUCCESS</span>
              <span className="stat-value">95%</span>
              <span className="stat-label">Success Rate</span>
            </div>
          </div>

          <div className="cta-buttons">
            <a href="/signup" className="btn btn-primary">Get Started Free</a>
            <a href="/calculator" className="btn btn-outline">Try ROI Calculator</a>
          </div>
          
          <p className="cta-note">Free consultation • No commitment required • Expert guidance included</p>
        </div>
      </div>

      <div className="footer-main">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <img src={logoUrl} alt="Royal Franchise" className="footer-logo" />
              <h3>Royal Franchise</h3>
              <p>Your trusted partner in finding the perfect franchise opportunity. Connecting entrepreneurs with established brands since 2020.</p>
            </div>

            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="/franchises">Browse Franchises</a></li>
                <li><a href="/calculator">Franchise Calculator</a></li>
                <li><a href="/blogs">Industry Insights</a></li>
                <li><a href="/contact">Contact Us</a></li>
              </ul>
            </div>

            <div className="footer-section">
              <h4>Contact Info</h4>
              <div className="contact-info">
                <div className="contact-item">
                  <span className="contact-icon">PHONE</span>
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">EMAIL</span>
                  <span>info@royalfranchise.com</span>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">ADDRESS</span>
                  <span>123 Business Ave, Suite 100<br />New York, NY 10001</span>
                </div>
              </div>
            </div>

            <div className="footer-section">
              <h4>Stay Updated</h4>
              <p>Get the latest franchise opportunities and industry news delivered to your inbox.</p>
              <form className="newsletter-form">
                <input type="email" placeholder="Enter your email" className="newsletter-input" />
                <button type="submit" className="btn btn-primary">Subscribe</button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <p>&copy; 2024 Royal Franchise. All rights reserved.</p>
            <div className="footer-links">
              <a href="/privacy">Privacy Policy</a>
              <a href="/terms">Terms of Service</a>
              <a href="/cookies">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer