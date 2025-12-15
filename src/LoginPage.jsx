import { useState } from 'react';
import { Eye, EyeOff, ShoppingCart, Bell, MessageSquare, User } from 'lucide-react';
import { Link } from 'react-router-dom';
export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    phone: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    console.log('Form submitted:', formData);
  };

  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif;
        }

        .container {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          background: #f9fafb;
        }

        /* Header */
        .header {
          background: white;
          border-bottom: 1px solid #e5e7eb;
          padding: 1rem;
        }

        .header-content {
          max-width: 1280px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .logo-text {
          font-size: 1.5rem;
          font-weight: bold;
        }

        .logo-accent {
          color: #f97316;
        }

        .nav {
          display: none;
          gap: 1.5rem;
        }

        .nav a {
          color: #374151;
          text-decoration: none;
          transition: color 0.2s;
        }

        .nav a:hover {
          color: #111827;
        }

        .header-actions {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .icon-button {
          position: relative;
          background: none;
          border: none;
          cursor: pointer;
          padding: 0.5rem;
        }

        .badge {
          position: absolute;
          top: 0;
          right: 0;
          background: #f97316;
          color: white;
          font-size: 0.75rem;
          border-radius: 50%;
          width: 1rem;
          height: 1rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .avatar {
          width: 2rem;
          height: 2rem;
          border-radius: 50%;
          background: #e5e7eb;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .trade-btn {
          background: #000;
          color: white;
          padding: 0.5rem 1.5rem;
          border: none;
          border-radius: 0.5rem;
          cursor: pointer;
          font-weight: 500;
          transition: background 0.2s;
        }

        .trade-btn:hover {
          background: #1f2937;
        }

        /* Main Content */
        .main-content {
          flex: 1;
          padding: 2rem 1rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .content-grid {
          max-width: 1200px;
          width: 100%;
          display: grid;
          grid-template-columns: 1fr;
          gap: 3rem;
          align-items: center;
        }

        .decorative-section {
          display: none;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 2rem;
          position: relative;
        }

        .watch-image {
          width: 10rem;
          height: 10rem;
          background: linear-gradient(135deg, #1e40af, #3b82f6);
          border-radius: 1.5rem;
          transform: rotate(-15deg);
          position: relative;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
        }

        .watch-strap {
          position: absolute;
          width: 3rem;
          height: 8rem;
          background: #1e3a8a;
          border-radius: 0.5rem;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
        }

        .watch-screen {
          position: absolute;
          width: 2rem;
          height: 1.5rem;
          background: #60a5fa;
          border-radius: 0.25rem;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
        }

        .avatar-circle {
          width: 5rem;
          height: 5rem;
          background: linear-gradient(135deg, #a855f7, #ec4899);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2.5rem;
          color: white;
          font-weight: bold;
          box-shadow: 0 10px 30px rgba(168, 85, 247, 0.4);
          position: absolute;
          top: 40%;
          right: 10%;
        }

        .camera-image {
          width: 12rem;
          height: 10rem;
          background: linear-gradient(135deg, #374151, #1f2937);
          border-radius: 1.5rem;
          transform: rotate(8deg);
          position: relative;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
          margin-top: 2rem;
        }

        .camera-body {
          position: absolute;
          width: 7rem;
          height: 5rem;
          background: #4b5563;
          border-radius: 0.5rem;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
        }

        .camera-lens {
          position: absolute;
          width: 3rem;
          height: 3rem;
          background: #1f2937;
          border-radius: 50%;
          top: 50%;
          left: 30%;
          transform: translate(-50%, -50%);
          border: 3px solid #6b7280;
        }

        /* Form Section */
        .form-section {
          max-width: 28rem;
          margin: 0 auto;
          width: 100%;
          background: white;
          padding: 2.5rem;
          border-radius: 1rem;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
        }

        .form-header {
          margin-bottom: 2rem;
        }

        .form-title {
          font-size: 1.875rem;
          font-weight: bold;
          margin-bottom: 0.5rem;
          color: #111827;
        }

        .form-subtitle {
          color: #6b7280;
          font-size: 0.9rem;
          line-height: 1.5;
        }

        .form-content {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .social-btn {
          width: 100%;
          border: 1px solid #d1d5db;
          border-radius: 0.5rem;
          padding: 0.75rem;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          background: white;
          cursor: pointer;
          transition: background 0.2s;
          font-size: 0.95rem;
        }

        .social-btn:hover {
          background: #f9fafb;
        }

        .divider {
          text-align: center;
          color: #6b7280;
          font-size: 0.9rem;
        }

        .form-group {
          display: flex;
          flex-direction: column;
        }

        .form-label {
          font-size: 0.875rem;
          font-weight: 500;
          color: #374151;
          margin-bottom: 0.4rem;
        }

        .form-input {
          width: 100%;
          border: 1px solid #d1d5db;
          border-radius: 0.5rem;
          padding: 0.65rem 1rem;
          font-size: 0.95rem;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
          color: #6b7280;
        }

        .form-input:focus {
          border-color: #3b82f6;
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
        }

        .password-input-wrapper {
          position: relative;
        }

        .password-input {
          padding-right: 2.5rem;
        }

        .password-toggle {
          position: absolute;
          right: 0.75rem;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          cursor: pointer;
          color: #9ca3af;
          padding: 0.25rem;
          display: flex;
          align-items: center;
        }

        .password-toggle:hover {
          color: #4b5563;
        }

        .submit-btn {
          width: 100%;
          background: #000;
          color: white;
          padding: 0.75rem;
          border: none;
          border-radius: 0.5rem;
          font-weight: 500;
          cursor: pointer;
          transition: background 0.2s;
          margin-top: 0.5rem;
        }

        .submit-btn:hover {
          background: #1f2937;
        }

        .signup-link {
          text-align: center;
          font-size: 0.875rem;
          color: #6b7280;
        }

        .signup-link a {
          color: #f97316;
          text-decoration: none;
          font-weight: 500;
        }

        .signup-link a:hover {
          color: #ea580c;
        }

        /* Footer */
        .footer {
          background: #000;
          color: white;
          padding: 3rem 1rem;
        }

        .footer-content {
          max-width: 1280px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
        }

        .footer-section h3 {
          font-weight: bold;
          margin-bottom: 1rem;
          font-size: 1rem;
        }

        .footer-text {
          font-size: 0.875rem;
          color: #9ca3af;
          line-height: 1.6;
        }

        .footer-links {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .footer-links a {
          color: #9ca3af;
          text-decoration: none;
          font-size: 0.875rem;
          transition: color 0.2s;
        }

        .footer-links a:hover {
          color: white;
        }

        .copyright {
          margin-top: 1rem;
        }

        /* Responsive */
        @media (min-width: 768px) {
          .nav {
            display: flex;
          }

          .main-content {
            padding: 4rem 1rem;
          }

          .content-grid {
            grid-template-columns: 1fr 1fr;
          }

          .decorative-section {
            display: flex;
          }

          .footer-content {
            grid-template-columns: 2fr 1fr 1fr;
          }
        }
      `}</style>

      <div className="container">
        {/* Header */}
        <header className="header">
          <div className="header-content">
            <div className="logo">
              <span className="logo-text">buy</span>
              <span className="logo-text logo-accent">bater</span>
            </div>
            
            <nav className="nav">
              <a href="#">About Us</a>
              <a href="#">Contact Us</a>
              <a href="#">Explore</a>
            </nav>

            <div className="header-actions">
              <button className="icon-button">
                <Bell size={20} />
                <span className="badge">2</span>
              </button>
              <button className="icon-button">
                <ShoppingCart size={20} />
                <span className="badge">1</span>
              </button>
              <button className="icon-button">
                <MessageSquare size={20} />
              </button>
              <button className="icon-button avatar">
                <User size={20} />
              </button>
              <button className="trade-btn">Trade</button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="main-content">
          <div className="content-grid">
            {/* Decorative Section */}
            <div className="decorative-section">
              <div className="watch-image">
                <div className="watch-strap"></div>
                <div className="watch-screen"></div>
              </div>
              <div className="avatar-circle">R</div>
              <div className="camera-image">
                <div className="camera-body">
                  <div className="camera-lens"></div>
                </div>
              </div>
            </div>

            {/* Form Section */}
            <div className="form-section">
              <div className="form-header">
                <h1 className="form-title">Log Into your account</h1>
                <p className="form-subtitle">Enter your information to log into your account and start swapping amazing products.</p>
              </div>

              <div className="form-content">
                {/* Social Login Buttons */}
                <button onClick={() => console.log('Google login')} className="social-btn">
                  <svg width="20" height="20" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  <span>Log in with Google</span>
                </button>

                <button onClick={() => console.log('Facebook login')} className="social-btn">
                  <svg width="20" height="20" fill="#1877F2" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                  <span>Log in with Facebook</span>
                </button>

                <div className="divider">or</div>

                {/* Form Fields */}
                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="remi@gmail.com"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="07062198402"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Password</label>
                  <div className="password-input-wrapper">
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      className="form-input password-input"
                      placeholder="••••••"
                    />
                    <button
                      onClick={() => setShowPassword(!showPassword)}
                      className="password-toggle"
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                </div>

                <button onClick={handleSubmit} className="submit-btn">
                  Log In
                </button>

               <p className="signup-link">
                Don't have an Account? <Link to="/signup">Sign Up</Link>
              </p>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="footer">
          <div className="footer-content">
            <div className="footer-section">
              <div className="logo">
                <span className="logo-text">buy</span>
                <span className="logo-text logo-accent">bater</span>
              </div>
              <p className="footer-text">
                Trade your people without the need for cash on your better website with
                convenient and secure way for individuals to trade, discover a new way
                to exchange and connect with others. Start trading and experience the
                benefits of a cashless economy.
              </p>
              <p className="footer-text copyright">
                © 2020 Buybater Inc · Privacy Policy
              </p>
            </div>
            
            <div className="footer-section">
              <h3>Buybater</h3>
              <ul className="footer-links">
                <li><a href="#">Explore</a></li>
                <li><a href="#">About Us</a></li>
              </ul>
            </div>
            
            <div className="footer-section">
              <h3>Support</h3>
              <ul className="footer-links">
                <li><a href="#">Contact Us</a></li>
              </ul>
              <h3 style={{marginTop: '1.5rem'}}>Media</h3>
              <ul className="footer-links">
                <li><a href="#">Facebook</a></li>
                <li><a href="#">Instagram</a></li>
                <li><a href="#">Twitter</a></li>
              </ul>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}