import { useState } from 'react'

const FAQ = () => {
  const [openFAQ, setOpenFAQ] = useState(null)

  const faqs = [
    {
      id: 1,
      question: "What is the typical franchise fee range?",
      answer: "Franchise fees typically range from $25,000 to $100,000, depending on the brand, industry, and territory size. This one-time fee grants you the right to operate under the franchisor's brand and system."
    },
    {
      id: 2,
      question: "How long does it take to open a franchise?",
      answer: "The timeline varies by franchise type, but typically ranges from 3-12 months. This includes site selection, lease negotiation, construction/renovation, training, and obtaining necessary permits and licenses."
    },
    {
      id: 3,
      question: "What ongoing support do franchisors provide?",
      answer: "Most franchisors provide ongoing training, marketing support, operational guidance, technology updates, and regular business reviews. The level of support varies by brand and is detailed in the Franchise Disclosure Document (FDD)."
    },
    {
      id: 4,
      question: "Can I finance my franchise investment?",
      answer: "Yes, there are multiple financing options including SBA loans, equipment financing, traditional bank loans, and some franchisors offer in-house financing programs. Many franchisees use a combination of personal investment and financing."
    },
    {
      id: 5,
      question: "What is the difference between a franchise and a business opportunity?",
      answer: "A franchise involves licensing a proven business model and brand, with ongoing support and fees. A business opportunity typically involves purchasing a system or product with less ongoing relationship and support compared to franchising."
    }
  ]

  const toggleFAQ = (id) => {
    setOpenFAQ(openFAQ === id ? null : id)
  }

  return (
    <section className="faq" id="faq">
      <div className="container">
        <h2 className="section-title">Frequently Asked Questions</h2>
        <p className="section-subtitle">Get answers to common franchising questions from our experts.</p>

        <div className="faq-list">
          {faqs.map((faq) => (
            <div key={faq.id} className={`faq-item ${openFAQ === faq.id ? 'open' : ''}`}>
              <button 
                className="faq-question"
                onClick={() => toggleFAQ(faq.id)}
              >
                <span>{faq.question}</span>
                <span className="faq-icon">{openFAQ === faq.id ? '−' : '+'}</span>
              </button>
              {openFAQ === faq.id && (
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ