import SectionHeader from './SectionHeader.jsx'
import SectionActions from "./SectionActions";
import ProductList from "./ProductList";
import SliderControls from "./SliderControls";
import './Topselling.css'
import { motion } from 'framer-motion'

const TopSelling = () => {
  return (
    <motion.div
      className="topselling-container"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="topselling-header">
        <SectionHeader />
        <SectionActions />
      </div>

      <ProductList />
      <SliderControls />
    </motion.div>
  );
};

export default TopSelling;
