import TestimonialCard from "./TestimonialCard";
import './HappyClients.css'
import { motion } from 'framer-motion'

const HappyClients = () => {
  return (
    <div className="happy-clients-container">
      <motion.h2
        className="happy-clients-title"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        Our happy clients
      </motion.h2>

      <div className="clients-wrapper">
        {/* Left Arrow */}
        <motion.button
          className="client-nav-arrow"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >←</motion.button>

        {/* Cards */}
        <motion.div
          className="testimonials-list"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <TestimonialCard
            name="Apalami"
            date="02 February"
            text="I recently visited this barber, and I must say it was a classic barber experience. He took the time to understand exactly what I wanted."
          />

          <TestimonialCard
            name="Jinoma"
            date="02 February"
            text="I've been using this blender daily for a month, and it blends smoothly without any issues. It's powerful enough to handle frozen fruits."
          />
        </motion.div>

        {/* Right Arrow */}
        <motion.button
          className="client-nav-arrow"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >→</motion.button>
      </div>
    </div>
  );
};

export default HappyClients;
