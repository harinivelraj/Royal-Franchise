const Insights = () => {
  const articles = [
    {
      id: 1,
      title: "Top 10 Franchise Opportunities in 2024",
      description: "Discover the most promising franchise opportunities this year.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&q=80",
      category: "Trends",
      readTime: "5 min",
      date: "Jan 15, 2024",
      link: "/blog/1"
    },
    {
      id: 2,
      title: "How to Finance Your Franchise Investment",
      description: "Complete guide to securing funding for your franchise purchase.",
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&q=80",
      category: "Finance",
      readTime: "8 min",
      date: "Jan 12, 2024",
      link: "/blog/2"
    },
    {
      id: 3,
      title: "Success Stories: Employee to Franchise Owner",
      description: "Inspiring stories of career transformation through franchising.",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&q=80",
      category: "Success",
      readTime: "7 min",
      date: "Jan 10, 2024",
      link: "/blog/3"
    }
  ]

  return (
    <section className="insights" id="insights">
      <div className="container">
        <h2 className="section-title">Latest Insights & Tips</h2>
        <p className="section-subtitle">Stay informed with expert advice and industry trends.</p>

        <div className="articles-grid">
          {articles.map((article) => (
            <article key={article.id} className="article-card">
              <div className="article-image">
                <img src={article.image} alt={article.title} />
                <div className="article-category">
                  <span className="category-badge">{article.category}</span>
                  <span className="read-time">{article.readTime}</span>
                </div>
              </div>

              <div className="article-content">
                <h3 className="article-title">{article.title}</h3>
                <p className="article-description">{article.description}</p>
                
                <div className="article-meta">
                  <span className="article-date">{article.date}</span>
                  <a href={article.link} className="article-link">Read More</a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="view-all-articles">
          <a href="/blogs" className="btn btn-outline">View All Articles</a>
        </div>
      </div>
    </section>
  )
}

export default Insights