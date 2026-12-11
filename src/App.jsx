import { useState } from 'react'
import './App.css'

function App() {
  const [darkMode, setDarkMode] = useState(false)
  const [fabOpen, setFabOpen] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', service: 'Leak Repair', date: '', message: '' })
  const [booked, setBooked] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const handleSubmit = (e) => { e.preventDefault(); setBooked(true) }

  return (
    <div className={darkMode ? 'app dark' : 'app light'}>
      {/* HEADER */}
      <header className="header">
        <img src="/logo (2).png" alt="Robertfix Plumbing" className="header-logo" />
        <nav>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#reviews">Reviews</a>
          <a href="#book" className="book-btn">Book Now</a>
          <button onClick={() => setDarkMode(!darkMode)} className="theme-toggle" title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}>
            <span className="toggle-track"><span className="toggle-thumb">{darkMode ? '🌙' : '☀️'}</span></span>
            <span className="toggle-label">{darkMode ? 'Dark' : 'Light'}</span>
          </button>
        </nav>
      </header>

      {/* HERO WITH FLOATING BADGES */}
      <section className="hero">
        <div className="hero-text">
          <span className="hero-pill">⭐ 4.9 Rated • Tokoza's #1 Plumber</span>
          <h1>Plumbing Fixed Right, <br /> First Time.</h1>
          <p>Fast, affordable & reliable plumbing in Tokoza & Gauteng. 24/7 Emergency Callouts.</p>
          <a href="#book" className="cta">Book a Plumber →</a>
          <p className="phone">📞 Call: 071 123 4567</p>
        </div>

        <div className="hero-img-wrap">
          <img src="/plumber.jpg" alt="Robertfix plumber fixing sink" className="hero-img" />
          {/* FLOATING BADGES */}
          <div className="float-badge badge-1"><span>⚡</span><div><b>30 Min</b><small>Emergency Response</small></div></div>
          <div className="float-badge badge-2"><span>⭐</span><div><b>4.9 / 5</b><small>120+ Reviews</small></div></div>
          <div className="float-badge badge-3"><span>🛡️</span><div><b>6 Months</b><small>Guarantee</small></div></div>
        </div>
      </section>

      {/* EMERGENCY BANNER */}
      <section className="emergency">
        <div>
          <h2>🚨 Burst Pipe? Geyser Leaking? Blocked Toilet?</h2>
          <p>Don't wait - water damage gets worse every minute. We respond in 30 minutes in Tokoza & surrounding areas.</p>
        </div>
        <div className="emergency-right">
          <a href="tel:0711234567" className="emergency-call">📞 CALL NOW</a>
          <span>No Call-Out Fee • Upfront Price • 6-Month Guarantee</span>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="section">
        <h2>About Robertfix</h2>
        <p className="subtitle">Your trusted local plumbers</p>
        <div className="about-grid">
          <div>
            <p><strong>Robertfix Plumbing</strong> is a family-run plumbing company based in Tokoza, Gauteng. We started with one van and one promise: show up on time, fix it properly, and charge a fair price.</p>
            <p>Today we help homeowners, landlords, and businesses across Gauteng with everything from a dripping tap to a full bathroom installation. No job is too small, and no leak is too stubborn for us.</p>
            <ul className="checklist">
              <li>✅ 10+ Years Experience</li>
              <li>✅ Licensed & Insured Plumbers</li>
              <li>✅ Upfront Pricing - No Hidden Fees</li>
              <li>✅ 6 Month Workmanship Guarantee</li>
            </ul>
          </div>
          <img src="/bathroom.webp" alt="Bathroom done by Robertfix" className="about-img" />
        </div>
        <div className="stats">
          <div className="float-card"><h3>500+</h3><p>Jobs Completed</p></div>
          <div className="float-card"><h3>4.9★</h3><p>Customer Rating</p></div>
          <div className="float-card"><h3>30 min</h3><p>Emergency Response</p></div>
          <div className="float-card"><h3>24/7</h3><p>Available</p></div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="section grey">
        <h2>What We Fix</h2>
        <div className="cards">
          <div className="card float-card"><img src="/plumber.jpg" alt="Leak repair" /><h3>🚿 Leak Repair</h3><p>Burst pipes, dripping taps, roof leaks. Fixed fast.</p><b>From R350</b></div>
          <div className="card float-card"><img src="/bathroom.webp" alt="Bathroom" /><h3>🚽 Toilet & Bathroom</h3><p>Blocked toilets, new installations, renovations.</p><b>From R450</b></div>
          <div className="card float-card"><img src="/geyser.jpg" alt="Geyser" /><h3>🔥 Geysers</h3><p>Geyser installation, repair & replacement.</p><b>From R950</b></div>
          <div className="card float-card"><img src="/plumber.jpg" alt="Drain cleaning" /><h3>🧱 Drain Cleaning</h3><p>Blocked drains, sewer lines, CCTV inspection.</p><b>From R400</b></div>
        </div>
      </section>

      {/* REVIEWS */}
      <section id="reviews" className="section">
        <h2>What Our Customers Say</h2>
        <p className="subtitle">Real reviews from real customers in Gauteng • 4.9★ from 120+ reviews</p>
        <div className="reviews-grid">
          <div className="review-card float-card"><div className="stars">★★★★★</div><p>"My geyser burst at 9pm. Robert came in 25 minutes, stopped the leak and replaced it the same night. Lifesaver!"</p><b>Thandi M. — Tokoza</b><span>Geyser Replacement</span></div>
          <div className="review-card float-card"><div className="stars">★★★★★</div><p>"Fair price, no stories. He told me the price before he started and stuck to it. My bathroom looks brand new."</p><b>Johannes K. — Alberton</b><span>Bathroom Renovation</span></div>
          <div className="review-card float-card"><div className="stars">★★★★★</div><p>"Blocked drain for 3 days, other plumbers couldn't fix it. Robertfix fixed it in one hour. I recommend them to everyone."</p><b>Sipho D. — Katlehong</b><span>Blocked Drain</span></div>
        </div>
        <div className="review-cta"><p>Trusted by 500+ homes in Tokoza & Gauteng</p><a href="#book" className="cta">Book Your Plumber →</a></div>
      </section>

      {/* BOOK SERVICES AREA */}
      <section id="book" className="section grey">
        <h2>Book a Service</h2>
        <p className="subtitle">Fill in the form - we'll call you back within 30 minutes</p>
        {booked ? (
          <div className="success">
            <h3>✅ Booking Received, {form.name}!</h3>
            <p>Thanks for booking <b>{form.service}</b>.</p>
            <p>We'll call you on <b>{form.phone}</b> to confirm your date: <b>{form.date}</b></p>
            <button onClick={() => setBooked(false)}>Book Another Service</button>
          </div>
        ) : (
          <form className="booking-form" onSubmit={handleSubmit}>
            <input name="name" placeholder="Your Full Name" value={form.name} onChange={handleChange} required />
            <input name="phone" placeholder="Phone / WhatsApp Number" value={form.phone} onChange={handleChange} required />
            <select name="service" value={form.service} onChange={handleChange}>
              <option>Leak Repair</option>
              <option>Blocked Drain / Toilet</option>
              <option>Geyser Installation / Repair</option>
              <option>Bathroom Renovation</option>
              <option>Emergency Plumbing</option>
              <option>Other</option>
            </select>
            <input type="date" name="date" value={form.date} onChange={handleChange} required />
            <textarea name="message" placeholder="Tell us what's wrong... e.g. My kitchen tap is leaking" rows="4" value={form.message} onChange={handleChange} />
            <button type="submit">Confirm Booking →</button>
            <p className="small">Emergency? Call us directly on 071 123 4567 - We answer 24/7</p>
          </form>
        )}
      </section>

      <footer>© 2026 Robertfix Plumbing • Tokoza, Gauteng • 071 123 4567</footer>

      {/* FLOATING ACTION MENU - REPLACES OLD WHATSAPP BUTTON */}
      <div className="fab-container">
        {fabOpen && (
          <div className="fab-menu">
            <a href="tel:0711234567" className="fab-item call">📞<span>Call Now</span></a>
            <a href="https://wa.me/27711234567?text=Hi%20Robertfix!%20I%20need%20a%20plumber.%20My%20problem%20is:" target="_blank" rel="noreferrer" className="fab-item whatsapp">💬<span>WhatsApp</span></a>
            <a href="#book" onClick={() => setFabOpen(false)} className="fab-item book">📅<span>Book Now</span></a>
            <button onClick={() => setDarkMode(!darkMode)} className="fab-item theme">{darkMode ? '☀️' : '🌙'}<span>{darkMode ? 'Light Mode' : 'Dark Mode'}</span></button>
          </div>
        )}
        <button onClick={() => setFabOpen(!fabOpen)} className={`fab-main ${fabOpen ? 'open' : ''}`}>
          {fabOpen ? '✕' : '🔧'}
        </button>
        <div className="fab-label">Need a Plumber?</div>
      </div>

      {/* FLOATING BACK TO TOP */}
      <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="back-to-top">↑</button>
    </div>
  )
}

export default App