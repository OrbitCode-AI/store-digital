import './Footer.css'

interface FooterProps {
  brandName?: string
}

function Footer({ brandName = 'DigitalHub' }: FooterProps) {
  return (
    <footer className="digital-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <h3>
              <span className="brand-icon">⚡</span>
              {brandName}
            </h3>
            <p>Premium digital products for modern creators.</p>
            <div className="social-links">
              <a href="#" aria-label="Twitter">
                𝕏
              </a>
              <a href="#" aria-label="GitHub">
                ⌨
              </a>
              <a href="#" aria-label="Discord">
                💬
              </a>
            </div>
          </div>

          <div className="footer-links">
            <div className="link-group">
              <h4>Products</h4>
              <ul>
                <li>
                  <a href="#">Templates</a>
                </li>
                <li>
                  <a href="#">Courses</a>
                </li>
                <li>
                  <a href="#">Tools</a>
                </li>
                <li>
                  <a href="#">Assets</a>
                </li>
              </ul>
            </div>

            <div className="link-group">
              <h4>Company</h4>
              <ul>
                <li>
                  <a href="#">About</a>
                </li>
                <li>
                  <a href="#">Blog</a>
                </li>
                <li>
                  <a href="#">Careers</a>
                </li>
                <li>
                  <a href="#">Press</a>
                </li>
              </ul>
            </div>

            <div className="link-group">
              <h4>Support</h4>
              <ul>
                <li>
                  <a href="#">Help Center</a>
                </li>
                <li>
                  <a href="#">Contact</a>
                </li>
                <li>
                  <a href="#">Status</a>
                </li>
                <li>
                  <a href="#">Changelog</a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2024 {brandName}. All rights reserved.</p>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">License</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

// Default export renders component in isolation for preview
export default function FooterPreview() {
  return <Footer brandName="DigitalPro" />
}

export { Footer }
