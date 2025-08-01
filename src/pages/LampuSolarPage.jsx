import { useState, useEffect } from 'react'
import '../App.css'

function LampuSolarPage() {
  const [selectedQuantity, setSelectedQuantity] = useState(1)
  const [selectedColor, setSelectedColor] = useState('warm-white')
  const [selectedPayment, setSelectedPayment] = useState('whatsapp')
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    phone: '',
    address: ''
  })

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const colors = [
    { id: 'warm-white', name: 'Cahaya Putih Hangat', hex: '#FFF8E1' },
    { id: 'cool-white', name: 'Cahaya Putih Sejuk', hex: '#F0F8FF' },
    { id: 'rgb', name: 'Warna-Warni (RGB)', hex: 'linear-gradient(45deg, #ff0000, #00ff00, #0000ff)' }
  ]

  const prices = {
    1: 89,
    2: 159,
    3: 219
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const orderDetails = `
Pesanan Lampu Solar LED:
- Kuantiti: ${selectedQuantity} unit
- Warna: ${colors.find(c => c.id === selectedColor)?.name}
- Harga: RM${prices[selectedQuantity]}
- Nama: ${customerInfo.name}
- Telefon: ${customerInfo.phone}
- Alamat: ${customerInfo.address}
- Kaedah Bayaran: ${selectedPayment === 'whatsapp' ? 'WhatsApp' : 'FPX Online Banking'}
    `
    
    if (selectedPayment === 'whatsapp') {
      const whatsappMessage = encodeURIComponent(orderDetails)
      window.open(`https://wa.me/60123456789?text=${whatsappMessage}`, '_blank')
    } else {
      alert('Terima kasih! Kami akan hubungi anda untuk proses pembayaran FPX.')
    }
  }

  return (
    <div className="landing-page">
      {/* Header Section */}
      <header className="hero-section">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              💡 Lampu Solar LED Premium
              <span className="highlight">Jimat Elektrik Sampai 90%!</span>
            </h1>
            <p className="hero-subtitle">
              Lampu solar terkini dengan teknologi LED berkualiti tinggi. 
              Sesuai untuk halaman, taman, kawasan luar dan dalam rumah.
            </p>
            <div className="hero-features">
              <div className="feature">⚡ Tanpa Bil Elektrik</div>
              <div className="feature">🌙 Auto On/Off</div>
              <div className="feature">💧 Tahan Hujan</div>
              <div className="feature">⭐ 2 Tahun Warranty</div>
            </div>
          </div>
          <div className="hero-image">
            <img 
              src="https://aleeyastores.com/wp-content/uploads/2023/11/33-1.png" 
              alt="Lampu Solar LED 100 Premium" 
              className="hero-product-image"
            />
          </div>
        </div>
      </header>

      {/* Product Gallery Section */}
      <section className="product-gallery-section">
        <div className="container">
          <h2>Galeri Produk Lampu Solar LED 100</h2>
          <div className="gallery-grid">
            <div className="gallery-item">
              <img 
                src="https://aleeyastores.com/wp-content/uploads/2023/11/33-1.png" 
                alt="Lampu Solar LED dipasang di taman"
              />
              <div className="gallery-caption">Sesuai untuk taman dan halaman</div>
            </div>
            <div className="gallery-item">
              <img 
                src="https://down-id.img.susercontent.com/file/id-11134207-7r98o-lofab4w7flvkbc" 
                alt="Lampu Solar LED malam hari"
              />
              <div className="gallery-caption">Pencahayaan terang pada malam hari</div>
            </div>
            <div className="gallery-item">
              <img 
                src="https://aleeyastores.com/wp-content/uploads/2023/11/33-1.png" 
                alt="Solar panel berkualiti tinggi"
              />
              <div className="gallery-caption">Panel solar berkualiti tinggi</div>
            </div>
            <div className="gallery-item">
              <img 
                src="https://down-id.img.susercontent.com/file/id-11134207-7r98o-lofab4w7flvkbc" 
                alt="Lampu Solar LED tahan cuaca"
              />
              <div className="gallery-caption">Tahan hujan dan cuaca ekstrem</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <h2>Kenapa Pilih Lampu Solar LED Kami?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <img 
                  src="https://aleeyastores.com/wp-content/uploads/2023/11/33-1.png" 
                  alt="Kualiti Premium" 
                  className="feature-icon-img"
                />
              </div>
              <h3>Kualiti Premium</h3>
              <p>Diperbuat daripada bahan berkualiti tinggi dengan panel solar yang tahan lama. LED chips dari brand terkenal dengan jaminan 50,000 jam operasi.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💰</div>
              <h3>Jimat Kos Elektrik</h3>
              <p>Sekali beli, selamanya jimat! Tiada bil elektrik tambahan. Dalam masa 6 bulan, lampu ni dah dapat balik modal yang awak invest.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <img 
                  src="https://down-id.img.susercontent.com/file/id-11134207-7r98o-lofab4w7flvkbc" 
                  alt="Bateri Tahan Lama" 
                  className="feature-icon-img"
                />
              </div>
              <h3>Bateri Tahan Lama</h3>
              <p>Bateri lithium berkualiti tinggi yang boleh tahan sehingga 12 jam operasi. Charge automatik pada siang hari, nyala automatik pada malam hari.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🌧️</div>
              <h3>Tahan Cuaca Buruk</h3>
              <p>IP65 waterproof rating - tahan hujan lebat, panas terik, dan angin kencang. Sesuai untuk Malaysia yang cuaca tak menentu.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <img 
                  src="https://aleeyastores.com/wp-content/uploads/2023/11/33-1.png" 
                  alt="Pilihan Warna Menarik" 
                  className="feature-icon-img"
                />
              </div>
              <h3>Pilihan Warna Menarik</h3>
              <p>3 pilihan mode pencahayaan - warm white untuk suasana cozy, cool white untuk pencahayaan terang, dan RGB untuk hiasan menarik.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚙️</div>
              <h3>Senang Pasang</h3>
              <p>Tak perlu panggil electrician! Senang je nak pasang - datang dengan bracket dan skru. 5 minit je dah siap pasang.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section">
        <div className="container">
          <h2>Apa Kata Pelanggan Kami?</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <p>"Memang best! Dah 8 bulan guna, masih terang macam baru. Bil elektrik turun RM30 sebulan!"</p>
              <div className="customer">- Puan Siti, Kajang</div>
            </div>
            <div className="testimonial-card">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <p>"RGB mode tu cantik sangat! Rumah nampak macam resort. Tetamu semua puji lampu ni."</p>
              <div className="customer">- En. Ahmad, Shah Alam</div>
            </div>
            <div className="testimonial-card">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <p>"Tahan hujan betul! Kelmarin hujan lebat 3 hari berturut-turut, lampu masih berfungsi normal."</p>
              <div className="customer">- Cik Aminah, Seremban</div>
            </div>
          </div>
        </div>
      </section>

      {/* Order Form Section */}
      <section className="order-section">
        <div className="container">
          <div className="order-content">
            <div className="order-info">
              <h2>🔥 Tawaran Terhad Masa!</h2>
              <div className="price-highlight">
                <span className="old-price">Harga Asal: RM120</span>
                <span className="current-price">Harga Promosi: Dari RM89</span>
              </div>
              <div className="urgency-text">
                ⏰ Tinggal 48 jam lagi! Dapatkan diskaun sehingga 40% untuk pembelian hari ini.
              </div>
              
              <div className="package-benefits">
                <h3>🎁 Bonus Percuma:</h3>
                <ul>
                  <li>✅ Remote control (nilai RM25)</li>
                  <li>✅ Bracket premium steel (nilai RM15)</li>
                  <li>✅ 2 tahun warranty</li>
                  <li>✅ Free delivery Klang Valley</li>
                  <li>✅ Installation guide video</li>
                </ul>
              </div>
            </div>

            <div className="order-form-container">
              <form className="order-form" onSubmit={handleSubmit}>
                <h3>📋 Tempah Sekarang</h3>
                
                {/* Quantity Selection */}
                <div className="form-group">
                  <label>Pilih Pakej:</label>
                  <div className="quantity-options">
                    {Object.entries(prices).map(([qty, price]) => (
                      <div 
                        key={qty}
                        className={`quantity-option ${selectedQuantity == qty ? 'selected' : ''}`}
                        onClick={() => setSelectedQuantity(parseInt(qty))}
                      >
                        <div className="qty-number">{qty} Unit</div>
                        <div className="qty-price">RM{price}</div>
                        {qty == 2 && <div className="popular-badge">Popular!</div>}
                        {qty == 3 && <div className="best-value-badge">Best Value!</div>}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Color Selection */}
                <div className="form-group">
                  <label>Pilih Mode Pencahayaan:</label>
                  <div className="color-options">
                    {colors.map((color) => (
                      <div
                        key={color.id}
                        className={`color-option ${selectedColor === color.id ? 'selected' : ''}`}
                        onClick={() => setSelectedColor(color.id)}
                      >
                        <div 
                          className="color-preview" 
                          style={{ background: color.hex }}
                        ></div>
                        <span>{color.name}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Customer Info */}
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

                {/* Payment Method */}
                <div className="form-group">
                  <label>Kaedah Bayaran:</label>
                  <div className="payment-options">
                    <div
                      className={`payment-option ${selectedPayment === 'whatsapp' ? 'selected' : ''}`}
                      onClick={() => setSelectedPayment('whatsapp')}
                    >
                      <div className="payment-logo">
                        <img 
                          src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" 
                          alt="WhatsApp Logo" 
                          className="payment-logo-img"
                        />
                      </div>
                      <div>
                        <div className="payment-name">WhatsApp</div>
                        <div className="payment-desc">Bayar melalui WhatsApp</div>
                      </div>
                    </div>
                    <div
                      className={`payment-option ${selectedPayment === 'fpx' ? 'selected' : ''}`}
                      onClick={() => setSelectedPayment('fpx')}
                    >
                      <div className="payment-logo">
                        <img 
                          src="https://cdn.prod.website-files.com/6261b09eab2dfc5cf277fc55/639b909308785477e253bbc4_APMsLPMs%20-%20Website%20Logo%20Template.png" 
                          alt="FPX Logo" 
                          className="payment-logo-img"
                        />
                      </div>
                      <div>
                        <div className="payment-name">FPX Online Banking</div>
                        <div className="payment-desc">Maybank, CIMB, Public Bank</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="order-summary">
                  <div className="summary-line">
                    <span>Jumlah: {selectedQuantity} unit × RM{prices[selectedQuantity]}</span>
                    <strong>RM{prices[selectedQuantity]}</strong>
                  </div>
                  <div className="summary-line total">
                    <span>Total Bayaran:</span>
                    <strong>RM{prices[selectedQuantity]}</strong>
                  </div>
                </div>

                <button type="submit" className="cta-button">
                  🛒 Tempah Sekarang - RM{prices[selectedQuantity]}
                </button>

                <div className="security-badges">
                  <div className="badge">🔒 Pembayaran Selamat</div>
                  <div className="badge">🚚 Penghantaran Percuma</div>
                  <div className="badge">↩️ 7 Hari Money Back</div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="company-info">
              <h3>💡 Solar LED Malaysia</h3>
              <p>Pembekal lampu solar LED berkualiti tinggi di Malaysia</p>
            </div>
            <div className="contact-info">
              <h4>Hubungi Kami:</h4>
              <p>📱 WhatsApp: 012-345 6789</p>
              <p>📧 Email: info@solarled.my</p>
              <p>⏰ Waktu Operasi: 9 Pagi - 6 Petang</p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2025 Solar LED Malaysia. Hak Cipta Terpelihara.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default LampuSolarPage
