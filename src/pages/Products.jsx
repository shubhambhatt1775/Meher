
import ProductsGrid from "../components/ProductsGrid";
import ProductsHeader from "../components/ProductsHeader";
import CategoryTabs from "../components/CategoryTabs";
import { motion } from 'framer-motion';

const Products = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            style={{ padding: "40px 20px", maxWidth: "1200px", margin: "0 auto", minHeight: "80vh" }}
        >
            <ProductsHeader />
            <CategoryTabs />
            <div style={{ marginTop: "40px" }}>
                <ProductsGrid />
            </div>
        </motion.div>
    );
};

export default Products;
