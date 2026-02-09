import ProductsHeader from "./ProductsHeader";
import CategoryTabs from "./CategoryTabs";
import ProductsGrid from "./ProductsGrid";
import { motion } from 'framer-motion';

const AllProductsSection = () => {
  return (
    <motion.div
      style={{
        padding: "30px",

        marginTop: "40px",
        fontFamily: "Arial, sans-serif",
      }}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <ProductsHeader />
      <CategoryTabs />
      <ProductsGrid />
    </motion.div>
  );
};

export default AllProductsSection;
