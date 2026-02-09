import React, { useState } from 'react'
import { Search, Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import './Navbar.css'

import { Link, useLocation } from 'react-router-dom'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'About Us', path: '/about-us' },
    { name: 'Blog', path: '/blog' },
    { name: 'Overview', path: '/overview' }
  ];

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  }

  return (
    <motion.div
      className="navbar-container"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="navbar">
        <div className="logo">
          <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
            <h2 style={{ fontWeight: "bolder" }}>Meher</h2>
          </Link>
        </div>

        <button className="mobile-menu-btn" onClick={toggleMenu}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <div className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
          {
            navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  to={item.path}
                  className={`nav-link ${isActive ? 'active' : ''}`}
                  key={item.name}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              )
            })
          }
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                className="nav-actions-mobile"
                style={{ display: 'flex', flexDirection: 'column', gap: '15px', width: '100%', alignItems: 'center', marginTop: '20px' }}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <div className="search-icon">
                  <Search strokeWidth={1.25} />
                </div>
                <button className="contact-btn">
                  Contact Us
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="nav-actions">
          <motion.div
            className="search-icon"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <Search strokeWidth={1.25} />
          </motion.div>

          <motion.button
            className="contact-btn"
            whileHover={{ scale: 1.05, backgroundColor: "black", color: "white", borderColor: "black" }}
            whileTap={{ scale: 0.95 }}
          >
            Contact Us
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}

export default Navbar