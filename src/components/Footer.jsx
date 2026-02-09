import './Footer.css'
import { motion } from 'framer-motion'

const Footer = () => {
  return (
    <motion.div
      className="footer-container"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
    >
      {/* Top Section */}
      <div className="footer-grid">
        {/* Brand */}
        <div className="footer-brand">
          <h2>Meher</h2>
          <p className="footer-address">
            We Do Not Divide Our Collections To Seasons. <br />
            Technology Park, 64 Mane Street <br />
            0885 Brooklyn <br />
            hello@meher.com
          </p>
        </div>

        {/* Customer Services */}
        <FooterColumn
          title="Customer Services"
          links={[
            "FAQ",
            "My Orders",
            "Start a Return",
            "Shipping and Return",
            "Terms and Conditions",
            "Privacy Policy",
          ]}
        />

        {/* Products */}
        <FooterColumn
          title="Products"
          links={[
            "Shoes",
            "Clothing",
            "Accessories",
            "Jewellery",
            "Men",
            "Women",
          ]}
        />

        {/* Company Info */}
        <FooterColumn
          title="Company Info"
          links={[
            "About Us",
            "How it works",
            "Affiliates",
            "Our Values",
            "Service Discount",
            "Educational Discount",
          ]}
        />

        {/* Social */}
        <div>
          <h4 className="footer-column-title">Follow us</h4>
          <div className="footer-social-links">
            <motion.div className="footer-social-item" whileHover={{ x: 5 }}>📘 Facebook</motion.div>
            <motion.div className="footer-social-item" whileHover={{ x: 5 }}>📸 Instagram</motion.div>
            <motion.div className="footer-social-item" whileHover={{ x: 5 }}>🔗 LinkedIn</motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <div>Copyright © 2024. All rights reserved</div>
        <div>Privacy &nbsp; | &nbsp; Security &nbsp; | &nbsp; Terms</div>
      </div>
    </motion.div>
  );
};

const FooterColumn = ({ title, links }) => {
  return (
    <div>
      <h4 className="footer-column-title">{title}</h4>
      <ul className="footer-links">
        {links.map((item, index) => (
          <li
            key={index}
            className="footer-link-item"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Footer;
