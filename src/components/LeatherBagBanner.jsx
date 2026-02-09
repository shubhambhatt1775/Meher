import BannerContent from "./BannerContent";
import BannerImage from "./BannerImage";
import './Banner.css'
import { motion } from 'framer-motion'

const LeatherBagBanner = () => {
  return (
    <motion.div
      className="banner-container"
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8 }}
    >
      <div className="banner-content-wrapper">
        <BannerContent />
        <BannerImage />
      </div>
    </motion.div>
  );
};

export default LeatherBagBanner;
