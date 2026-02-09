import React from 'react'
import { MoveRight } from 'lucide-react'
import { motion } from 'framer-motion'
import './HeroSection.css'

const HeroSection = () => {

  const url = [
    "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cGVvcGxlfGVufDB8fDB8fHww",
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cGVvcGxlfGVufDB8fDB8fHww",
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8cGVvcGxlfGVufDB8fDB8fHww"
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <motion.div
      className="hero-container"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div className="hero-content" variants={itemVariants}>
        <h1 className="hero-title">
          Access to High-Quality,<br />
          <span className="highlight-bold">Eco-Friendly</span> Products <br />
          and services
          <span className="hero-cta">
            <MoveRight size={80} strokeWidth={0.5} />
            <motion.button
              className="cta-button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Contact Us
            </motion.button>
          </span>
        </h1>
      </motion.div>

      <motion.div className="hero-stats-card" variants={itemVariants}>
        <div className="avatar-group">
          {url.map((item, index) => {
            return <img key={index} className="avatar-img" style={{ marginLeft: index === 0 ? "0px" : "-23px" }} src={item} alt="User Avatar" />
          })}
          <div className="avatar-plus">+</div>
        </div>
        <h1 className="stats-count">500+</h1>
        <h5 className="stats-label">Happy Customer</h5>
      </motion.div>
    </motion.div >
  )
}

export default HeroSection