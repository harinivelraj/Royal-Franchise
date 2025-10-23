const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-badges">
            <div className="hero-badge">
              <span className="badge-icon">VERIFIED</span>
              <span>100% Brands Verified</span>
            </div>
            <div className="hero-badge">
              <span className="badge-icon">PREMIUM</span>
              <span>Elite Opportunities</span>
            </div>
            <div className="hero-badge">
              <span className="badge-icon">SUPPORT</span>
              <span>Expert Support</span>
            </div>
          </div>
          <h1 className="hero-title">Royal Franchise – Build Your Empire</h1>
          <p className="hero-subtitle">Your trusted partner in finding the perfect franchise opportunity. Connecting entrepreneurs with established brands since 2020.</p>
          <div className="hero-actions">
            <a href="/franchises" className="btn btn-primary">Explore Royal Franchise</a>
            <a href="/blogs" className="btn btn-outline">Learn More</a>
          </div>
        </div>
      </div>

      <div className="cta-banner">
        <div className="container">
          <div className="cta-content">
            <span className="cta-icon">CALCULATOR</span>
            <span className="cta-text">Looking for the Perfect Franchise? Use our Free Franchise Calculator & Find Your Best Match!</span>
            <a href="/calculator" className="btn btn-cta">Try Calculator</a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero