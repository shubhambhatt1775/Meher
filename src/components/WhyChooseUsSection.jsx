import LeftImage from "./LeftImage.jsx"
import RightAccordion from "./RightAccordion.jsx"
import FeatureCards from "./FeatureCards.jsx"
import './WhyChooseUs.css'
import { motion } from 'framer-motion'

const WhyChooseUsSection = () => {
  return (
    <div className="why-choose-us-container">
      {/* Top Section */}
      <div className="why-choose-us-top">
        <motion.div
          className="left-image-container"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <LeftImage />
        </motion.div>
        <motion.div
          className="right-accordion-container"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <RightAccordion />
        </motion.div>
      </div>

      {/* Bottom Cards */}
      <FeatureCards />
    </div>
  );
};

export default WhyChooseUsSection;
