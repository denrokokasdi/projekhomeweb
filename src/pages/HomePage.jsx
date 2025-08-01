import { Link } from 'react-router-dom'
import './Home.css'

function HomePage() {
  return (
    <div className="home-page">
      <div className="container">
        <header className="home-header">
          <h1>🌟 Sample Landing Pages</h1>
          <p>Collection of professional landing page samples for various products and services</p>
        </header>

        <div className="samples-grid">
          <div className="sample-card">
            <div className="sample-preview">
              <img 
                src="https://aleeyastores.com/wp-content/uploads/2023/11/33-1.png" 
                alt="Lampu Solar LED Preview"
                className="sample-image"
              />
            </div>
            <div className="sample-info">
              <h3>Lampu Solar LED Premium</h3>
              <p>Complete e-commerce landing page with order form, payment integration, and product gallery.</p>
              <div className="sample-features">
                <span className="feature-tag">E-commerce</span>
                <span className="feature-tag">Payment Integration</span>
                <span className="feature-tag">WhatsApp</span>
                <span className="feature-tag">FPX</span>
              </div>
              <Link to="/sample1-lampu-solar" className="view-sample-btn">
                🔗 View Sample
              </Link>
            </div>
          </div>

          <div className="sample-card">
            <div className="sample-preview">
              <img 
                src="https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop" 
                alt="Shawarma Restaurant Preview" 
                className="preview-image"
              />
            </div>
            <div className="sample-info">
              <h3>Shawarma Damascus</h3>
              <p>Landing page untuk kedai shawarma dengan order form yang creative dan copywriting yang buat lapar</p>
              <div className="sample-features">
                <span className="feature-tag">🥙 Food Ordering</span>
                <span className="feature-tag">📱 WhatsApp Orders</span>
                <span className="feature-tag">🛒 Cart System</span>
                <span className="feature-tag">🌟 Reviews</span>
              </div>
              <Link to="/sample2-shawarma" className="view-sample-btn">
                👀 View Sample
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HomePage
