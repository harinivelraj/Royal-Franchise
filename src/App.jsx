import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import HowItWorks from './components/HowItWorks'
import FeaturedFranchises from './components/FeaturedFranchises'
import Insights from './components/Insights'
import FAQ from './components/FAQ'
import Footer from './components/Footer'

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <HowItWorks />
      <FeaturedFranchises />
      <Insights />
      <FAQ />
      <Footer />
    </div>
  )
}

export default App