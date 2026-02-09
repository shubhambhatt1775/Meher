import React from 'react'
import { Heart, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import './IntroBanner.css'

const IntroBanner = () => {

  const card = [{
    width: "650px",
    backgroundImage: "https://i.pinimg.com/736x/c4/86/fd/c486fdd6d690a27cc977fbb3d1ce1175.jpg",
    text: "Get up to 5% off discounts"
  }, {
    width: "450px",
    backgroundImage: "https://i.pinimg.com/1200x/16/41/5d/16415d0a3ad583e957923d2ed4e5d24c.jpg",
    text: "soothing cap coonected comfort "
  }, {
    width: "450px",
    backgroundImage: "https://i.pinimg.com/1200x/19/3b/18/193b18c05ef6614e406be8823b5c2ed0.jpg",
    text: "wmx rubbr zebra shoes"
  }]

  return (
    <div>
      <motion.div
        className="intro-container"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, staggerChildren: 0.2 }}
      >
        {card.map(function (item, index) {
          return (
            <motion.div
              key={index}
              className="intro-card"
              style={{ backgroundImage: `url('${item.backgroundImage}')` }}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className='card-top'>
                <div className="heart-icon">
                  <Heart size={30} strokeWidth={0.8} color="black" />
                </div>
                <motion.button
                  className="buy-now-btn"
                  whileHover={{ scale: 1.1, backgroundColor: "rgba(255,255,255,0.8)" }}
                  whileTap={{ scale: 0.9 }}
                >Buy Now </motion.button>
              </div>

              <div className="card-text">
                {item.text}
              </div>
              <div className="text-bg-1"></div>
              <div className="text-bg-2"></div>
            </motion.div>
          )
        })}
      </motion.div>

      <motion.div
        className="featured-section"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        viewport={{ once: true }}
      >
        <div className="featured-line-container">
          <motion.div
            className="featured-line-active"
            initial={{ width: 0 }}
            whileInView={{ width: "240px" }}
            transition={{ duration: 1, ease: "easeInOut" }}
            viewport={{ once: true }}
          />
        </div>

        <motion.div
          className="featured-badge"
          whileHover={{ scale: 1.05 }}
        >
          Featured Work
        </motion.div>
        <div className="arrow-circle">
          <ArrowRight size={14} />
        </div>
      </motion.div>
    </div>
  )
}

export default IntroBanner