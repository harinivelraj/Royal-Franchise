import image1 from '../../assets/image1.PNG'
import image2 from '../../assets/image2.PNG'
import image3 from '../../assets/image3.PNG'

const FeaturedFranchises = () => {
  const franchises = [
    {
      id: 1,
      name: "Fruitlicious",
      category: "Food & Beverage",
      rating: 4.8,
      reviews: 1250,
      description: "Wholesome fruit blends & juices, served fresh daily through smart vending",
      image: image1,
      logo: image1,
      investment: "$1.3M - $2.3M",
      roiRange: "15-20%",
      tags: ["Nationwide", "24/7 Support", "Marketing Assistance", "+1 more"],
      trending: true
    },
    {
      id: 2,
      name: "Sip & Smoke",
      category: "Food & Beverage",
      rating: 4.6,
      reviews: 890,
      description: "A perfect place to relax, refresh, and recharge with a cup of chai and chilled vibes",
      image: image2,
      logo: image2,
      investment: "$116K - $263K",
      roiRange: "12-18%",
      tags: ["Nationwide", "Low Investment", "Flexible Locations", "+1 more"]
    },
    {
      id: 3,
      name: "browlicious",
      category: "Retail",
      rating: 4.5,
      reviews: 670,
      description: "Convenience store chain offering everyday essentials with 24/7 operation model.",
      image: image3,
      logo: image3,
      investment: "$37K - $1.6M",
      roiRange: "10-15%",
      tags: ["Nationwide", "24/7 Operation", "High Foot Traffic", "+1 more"],
      trending: true
    },
    {
      id: 4,
      name: "Anytime Fitness",
      category: "Health & Fitness",
      rating: 4.9,
      reviews: 430,
      description: "24-hour fitness centers with strong membership retention and growth potential.",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80",
      logo: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&q=80",
      investment: "$46K - $321K",
      roiRange: "18-25%",
      tags: ["Regional", "24/7 Access", "Recurring Revenue", "+1 more"],
      trending: true
    },
    {
      id: 5,
      name: "The UPS Store",
      category: "Business Services",
      rating: 4.7,
      reviews: 320,
      description: "Shipping, printing, and business services with strong brand recognition.",
      image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&q=80",
      logo: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=200&q=80",
      investment: "$178K - $403K",
      roiRange: "14-19%",
      tags: ["Nationwide", "Strong Brand", "Multiple Services", "+1 more"]
    },
    {
      id: 6,
      name: "Kumon",
      category: "Education",
      rating: 4.8,
      reviews: 580,
      description: "Math and reading enrichment programs for children with proven curriculum.",
      image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80",
      logo: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=200&q=80",
      investment: "$70K - $150K",
      roiRange: "16-22%",
      tags: ["Regional", "Education Market", "Recurring Students", "+1 more"],
      trending: true
    }
  ]

  return (
    <section className="featured-franchises" id="featured-franchises">
      <div className="container">
        <h2 className="section-title">Featured Franchise Opportunities</h2>
        <p className="section-subtitle">
          Discover top-rated franchise opportunities handpicked by our experts based on profitability, support, and growth potential.
        </p>
        <a href="/franchises" className="view-all-link">View All Franchises</a>

        <div className="franchises-grid">
          {franchises.map((franchise) => (
            <div key={franchise.id} className="franchise-card">
              {franchise.trending && <div className="trending-badge">Trending</div>}
              
              <div className="franchise-image">
                <img src={franchise.image} alt={franchise.name} />
              </div>

              <div className="franchise-content">
                <div className="franchise-header">
                  <img src={franchise.logo} alt={`${franchise.name} logo`} className="franchise-logo" />
                  <div className="franchise-meta">
                    <h3 className="franchise-name">{franchise.name}</h3>
                    <div className="franchise-category">
                      <span className="category-badge">{franchise.category}</span>
                      <div className="rating">
                        <span className="rating-star">★</span>
                        <span className="rating-value">{franchise.rating}</span>
                        <span className="rating-count">({franchise.reviews})</span>
                      </div>
                    </div>
                  </div>
                </div>

                <p className="franchise-description">{franchise.description}</p>

                <div className="franchise-stats">
                  <div className="stat">
                    <span className="stat-label">Investment</span>
                    <span className="stat-value">{franchise.investment}</span>
                  </div>
                  <div className="stat">
                    <span className="stat-label">ROI Range</span>
                    <span className="stat-value">{franchise.roiRange}</span>
                  </div>
                </div>

                <div className="franchise-tags">
                  {franchise.tags.map((tag, index) => (
                    <span key={index} className="tag">{tag}</span>
                  ))}
                </div>

                <button className="btn btn-primary franchise-cta">View Details</button>
              </div>
            </div>
          ))}
        </div>

        <div className="consultation-cta">
          <h3 className="cta-title">Can't Find What You're Looking For?</h3>
          <p className="cta-subtitle">
            Our franchise experts can help you discover opportunities that perfectly match your investment goals, location preferences, and business interests.
          </p>
          <div className="cta-buttons">
            <a href="/contact" className="btn btn-primary">Get Personal Consultation</a>
            <a href="/calculator" className="btn btn-outline">Use ROI Calculator</a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FeaturedFranchises