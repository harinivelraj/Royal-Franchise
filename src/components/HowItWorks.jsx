const HowItWorks = () => {
  return (
    <section className="how-it-works" id="how-it-works">
      <div className="container">
        <h2 className="section-title">How Royal Franchise Works</h2>
        <p className="section-subtitle">Your journey to franchise ownership made simple with our proven 4-step process.</p>
        
        <div className="steps-grid">
          <div className="step">
            <div className="step-number">1</div>
            <div className="step-icon">SEARCH</div>
            <h3 className="step-title">Search Franchises</h3>
            <p className="step-description">
              Browse our extensive database of vetted franchise opportunities across various industries and investment levels.
            </p>
            <a href="/franchises" className="step-link">Browse Now</a>
          </div>

          <div className="step">
            <div className="step-number">2</div>
            <div className="step-icon">COMPARE</div>
            <h3 className="step-title">Compare Opportunities</h3>
            <p className="step-description">
              Analyze franchise details, investment requirements, ROI projections, and market potential side by side.
            </p>
            <a href="/franchises" className="step-link">View Comparison</a>
          </div>

          <div className="step">
            <div className="step-number">3</div>
            <div className="step-icon">CALCULATE</div>
            <h3 className="step-title">Calculate ROI</h3>
            <p className="step-description">
              Use our advanced calculator to project your potential returns, break-even timeline, and profitability scenarios.
            </p>
            <a href="/calculator" className="step-link">Try Calculator</a>
          </div>

          <div className="step">
            <div className="step-number">4</div>
            <div className="step-icon">CONNECT</div>
            <h3 className="step-title">Connect with Brands</h3>
            <p className="step-description">
              Get matched with franchise brands, schedule consultations, and receive personalized support throughout the process.
            </p>
            <a href="/contact" className="step-link">Get Started</a>
          </div>
        </div>

        <div className="cta-section">
          <h3 className="cta-title">Ready to Start Your Franchise Journey?</h3>
          <p className="cta-subtitle">Join thousands of entrepreneurs who have successfully launched their businesses with our guidance and support.</p>
          <div className="cta-buttons">
            <a href="/signup" className="btn btn-primary">Create Free Account</a>
            <a href="/contact" className="btn btn-outline">Speak with Expert</a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HowItWorks