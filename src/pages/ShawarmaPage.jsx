import { useState, useEffect } from 'react'
import './Shawarma.css'

function ShawarmaPage() {
  const [selectedItems, setSelectedItems] = useState([])
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    phone: '',
    address: '',
    notes: ''
  })

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const shawarmaTypes = [
    {
      id: 'chicken-classic',
      name: 'Chicken Shawarma Classic',
      price: 12,
      description: 'Daging ayam yang dipanggang sempurna dengan bumbu rahsia Timur Tengah, salad segar, sos garlic yang creamy dan pickles yang crispy. Dibungkus dalam roti pita yang lembut dan hangat.',
      image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&h=300&fit=crop',
      popular: true,
      ingredients: ['Ayam Panggang', 'Roti Pita', 'Salad', 'Sos Garlic', 'Pickles', 'Tomato']
    },
    {
      id: 'beef-deluxe',
      name: 'Beef Shawarma Deluxe',
      price: 15,
      description: 'Daging lembu premium yang slow-cooked selama 8 jam dengan rempah istimewa, cheese mozzarella yang meleleh, french fries crispy, dan sos tahini yang authentic. Syurga untuk pencinta daging!',
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop',
      premium: true,
      ingredients: ['Daging Lembu Premium', 'Cheese Mozzarella', 'French Fries', 'Sos Tahini', 'Onion', 'Parsley']
    },
    {
      id: 'lamb-special',
      name: 'Lamb Shawarma Special',
      price: 18,
      description: 'Daging kambing yang tender dan juicy, dimasak dengan teknik traditional Middle East. Dilengkapi dengan hummus homemade, roasted vegetables, dan mint yogurt sauce yang menyegarkan.',
      image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=400&h=300&fit=crop',
      chef: true,
      ingredients: ['Lamb Tender', 'Hummus Homemade', 'Roasted Vegetables', 'Mint Yogurt', 'Red Onion']
    },
    {
      id: 'mixed-monster',
      name: 'Mixed Monster Shawarma',
      price: 22,
      description: 'Kombinasi triple meat - chicken, beef dan lamb dalam satu wrap! Untuk yang benar-benar lapar dan nak rasa semua jenis protein. Saiz jumbo dengan extra everything!',
      image: 'https://images.unsplash.com/photo-1628294895950-9805252327bc?w=400&h=300&fit=crop',
      monster: true,
      ingredients: ['Triple Meat Combo', 'Extra Cheese', 'Double Vegetables', 'Mixed Sauces', 'Jumbo Size']
    }
  ]

  const addToOrder = (item) => {
    const existingItem = selectedItems.find(selected => selected.id === item.id)
    if (existingItem) {
      setSelectedItems(selectedItems.map(selected => 
        selected.id === item.id 
          ? { ...selected, quantity: selected.quantity + 1 }
          : selected
      ))
    } else {
      setSelectedItems([...selectedItems, { ...item, quantity: 1 }])
    }
  }

  const removeFromOrder = (itemId) => {
    setSelectedItems(selectedItems.filter(item => item.id !== itemId))
  }

  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity === 0) {
      removeFromOrder(itemId)
    } else {
      setSelectedItems(selectedItems.map(item => 
        item.id === itemId ? { ...item, quantity: newQuantity } : item
      ))
    }
  }

  const getTotalPrice = () => {
    return selectedItems.reduce((total, item) => total + (item.price * item.quantity), 0)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (selectedItems.length === 0) {
      alert('Sila pilih sekurang-kurangnya satu item!')
      return
    }

    const orderDetails = `
🥙 *PESANAN SHAWARMA DAMASCUS*

👤 *Pelanggan:* ${customerInfo.name}
📱 *Telefon:* ${customerInfo.phone}
📍 *Alamat:* ${customerInfo.address}

🍽️ *PESANAN:*
${selectedItems.map(item => 
  `• ${item.name} x${item.quantity} = RM${(item.price * item.quantity).toFixed(2)}`
).join('\n')}

💰 *JUMLAH TOTAL: RM${getTotalPrice().toFixed(2)}*

📝 *Nota Tambahan:* ${customerInfo.notes || 'Tiada'}

Terima kasih! Kami akan sediakan pesanan anda dalam masa 20-25 minit.
    `
    
    const whatsappMessage = encodeURIComponent(orderDetails)
    window.open(`https://wa.me/60123456789?text=${whatsappMessage}`, '_blank')
  }

  return (
    <div className="shawarma-page">
      {/* Header Section */}
      <header className="shawarma-hero">
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              🥙 Shawarma Damascus
              <span className="tagline">Authentic Middle Eastern Taste</span>
            </h1>
            <p className="hero-subtitle">
              Rasa asli Timur Tengah yang akan buat awak addicted! Daging yang dipanggang sempurna, 
              roti pita yang fresh, dan sos rahsia yang memang confirm sedap giler!
            </p>
            <div className="hero-badges">
              <div className="badge">🔥 Halal Certified</div>
              <div className="badge">⏰ Fresh Daily</div>
              <div className="badge">🚚 Fast Delivery</div>
              <div className="badge">👨‍🍳 Chef Damascus</div>
            </div>
            <div className="hero-cta">
              <button 
                className="order-now-btn"
                onClick={() => document.getElementById('menu').scrollIntoView({ behavior: 'smooth' })}
              >
                🛒 Order Sekarang
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* About Section */}
      <section className="about-section">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h2>🌟 Kenapa Shawarma Kami Berbeza?</h2>
              <p>
                Dari Damascus, Syria ke hati Malaysia! Chef kami yang berasal dari Timur Tengah 
                membawa resipi turun-temurun yang dah berusia lebih 50 tahun. Setiap gigitan 
                shawarma kami adalah journey ke tanah Arab yang authentic.
              </p>
              <div className="special-features">
                <div className="feature">
                  <span className="feature-icon">🔥</span>
                  <div>
                    <h4>24 Jam Marination</h4>
                    <p>Daging direndam dengan 15 jenis rempah rahsia selama sehari penuh</p>
                  </div>
                </div>
                <div className="feature">
                  <span className="feature-icon">🥖</span>
                  <div>
                    <h4>Fresh Pita Bread</h4>
                    <p>Roti pita dibuat fresh setiap hari, lembut dan hangat</p>
                  </div>
                </div>
                <div className="feature">
                  <span className="feature-icon">🌿</span>
                  <div>
                    <h4>Homemade Sauces</h4>
                    <p>Semua sos dibuat sendiri dengan resipi original Damascus</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="about-image">
              <img 
                src="https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500&h=400&fit=crop" 
                alt="Chef preparing shawarma"
                className="chef-image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="menu-section">
        <div className="container">
          <h2 className="section-title">🍽️ Menu Shawarma Yang Memang Confirm Sedap!</h2>
          <p className="section-subtitle">
            Pilih shawarma kegemaran awak. Setiap satu memang worth it dan akan buat awak craving lagi!
          </p>
          
          <div className="menu-grid">
            {shawarmaTypes.map((item) => (
              <div key={item.id} className="menu-item">
                {item.popular && <div className="item-badge popular">🔥 Popular</div>}
                {item.premium && <div className="item-badge premium">👑 Premium</div>}
                {item.chef && <div className="item-badge chef">👨‍🍳 Chef Special</div>}
                {item.monster && <div className="item-badge monster">🦍 Monster Size</div>}
                
                <div className="item-image">
                  <img src={item.image} alt={item.name} />
                  <div className="price-overlay">RM{item.price}</div>
                </div>
                
                <div className="item-content">
                  <h3 className="item-name">{item.name}</h3>
                  <p className="item-description">{item.description}</p>
                  
                  <div className="ingredients">
                    <h4>🥗 Ingredients:</h4>
                    <div className="ingredient-tags">
                      {item.ingredients.map((ingredient, index) => (
                        <span key={index} className="ingredient-tag">{ingredient}</span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="item-footer">
                    <div className="item-price">RM{item.price.toFixed(2)}</div>
                    <button 
                      className="add-to-order-btn"
                      onClick={() => addToOrder(item)}
                    >
                      ➕ Add to Order
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Order Summary & Form */}
      {selectedItems.length > 0 && (
        <section className="order-section">
          <div className="container">
            <div className="order-content">
              <div className="order-summary">
                <h3>🛒 Pesanan Anda</h3>
                <div className="order-items">
                  {selectedItems.map((item) => (
                    <div key={item.id} className="order-item">
                      <div className="item-info">
                        <img src={item.image} alt={item.name} className="item-thumb" />
                        <div>
                          <h4>{item.name}</h4>
                          <span className="item-unit-price">RM{item.price} each</span>
                        </div>
                      </div>
                      <div className="quantity-controls">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="qty-btn"
                        >
                          ➖
                        </button>
                        <span className="quantity">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="qty-btn"
                        >
                          ➕
                        </button>
                      </div>
                      <div className="item-total">
                        RM{(item.price * item.quantity).toFixed(2)}
                      </div>
                      <button 
                        onClick={() => removeFromOrder(item.id)}
                        className="remove-btn"
                      >
                        🗑️
                      </button>
                    </div>
                  ))}
                </div>
                <div className="order-total">
                  <strong>Total: RM{getTotalPrice().toFixed(2)}</strong>
                </div>
              </div>

              <div className="order-form-container">
                <form className="order-form" onSubmit={handleSubmit}>
                  <h3>📋 Maklumat Penghantaran</h3>
                  
                  <div className="form-group">
                    <label>Nama Penuh:</label>
                    <input
                      type="text"
                      required
                      value={customerInfo.name}
                      onChange={(e) => setCustomerInfo({...customerInfo, name: e.target.value})}
                      placeholder="Contoh: Ahmad bin Ali"
                    />
                  </div>

                  <div className="form-group">
                    <label>Nombor Telefon:</label>
                    <input
                      type="tel"
                      required
                      value={customerInfo.phone}
                      onChange={(e) => setCustomerInfo({...customerInfo, phone: e.target.value})}
                      placeholder="Contoh: 012-3456789"
                    />
                  </div>

                  <div className="form-group">
                    <label>Alamat Penghantaran:</label>
                    <textarea
                      required
                      value={customerInfo.address}
                      onChange={(e) => setCustomerInfo({...customerInfo, address: e.target.value})}
                      placeholder="Masukkan alamat lengkap untuk penghantaran..."
                      rows="3"
                    />
                  </div>

                  <div className="form-group">
                    <label>Nota Tambahan (Optional):</label>
                    <textarea
                      value={customerInfo.notes}
                      onChange={(e) => setCustomerInfo({...customerInfo, notes: e.target.value})}
                      placeholder="Contoh: Extra pedas, kurang sayur, etc..."
                      rows="2"
                    />
                  </div>

                  <div className="delivery-info">
                    <div className="info-item">
                      <span className="info-icon">⏰</span>
                      <div>
                        <strong>Masa Penyediaan:</strong>
                        <p>20-25 minit</p>
                      </div>
                    </div>
                    <div className="info-item">
                      <span className="info-icon">🚚</span>
                      <div>
                        <strong>Delivery Fee:</strong>
                        <p>RM5 (Free above RM30)</p>
                      </div>
                    </div>
                    <div className="info-item">
                      <span className="info-icon">💳</span>
                      <div>
                        <strong>Bayaran:</strong>
                        <p>Cash on Delivery</p>
                      </div>
                    </div>
                  </div>

                  <button type="submit" className="submit-order-btn">
                    📱 Order via WhatsApp - RM{getTotalPrice().toFixed(2)}
                  </button>

                  <div className="whatsapp-info">
                    <p>🔔 Pesanan akan dihantar ke WhatsApp untuk pengesahan</p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Reviews Section */}
      <section className="reviews-section">
        <div className="container">
          <h2>💬 Apa Kata Pelanggan Kami?</h2>
          <div className="reviews-grid">
            <div className="review-card">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <p>"Memang authentic taste! Rasa macam makan kat Damascus betul-betul. Beef shawarma tu memang juara!"</p>
              <div className="reviewer">- Farah, Petaling Jaya</div>
            </div>
            <div className="review-card">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <p>"Mixed Monster memang monster! Kenyang giler, portion besar, dan semua jenis daging sedap. Worth every penny!"</p>
              <div className="reviewer">- Azman, KLCC</div>
            </div>
            <div className="review-card">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <p>"Roti pita dia fresh, sos garlic memang addictive. Dah jadi langganan tetap, order 3 kali seminggu!"</p>
              <div className="reviewer">- Siti, Mont Kiara</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="shawarma-footer">
        <div className="container">
          <div className="footer-content">
            <div className="restaurant-info">
              <h3>🥙 Shawarma Damascus</h3>
              <p>Authentic Middle Eastern Experience in Malaysia</p>
              <div className="contact-info">
                <p>📱 WhatsApp: 012-345 6789</p>
                <p>⏰ Buka: 11 Pagi - 11 Malam</p>
                <p>📍 Jalan Alor, Bukit Bintang, KL</p>
              </div>
            </div>
            <div className="quick-links">
              <h4>Quick Order:</h4>
              <div className="quick-order-btns">
                {shawarmaTypes.slice(0, 2).map((item) => (
                  <button 
                    key={item.id}
                    className="quick-order-btn"
                    onClick={() => addToOrder(item)}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2025 Shawarma Damascus. Halal & Delicious.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default ShawarmaPage
