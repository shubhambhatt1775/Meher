import ProductCard from "./ProductCard";
import './Topselling.css' // Reusing the CSS file where .product-list is defined
import { motion } from 'framer-motion';

const products = [
  {
    title: "Summer griles dress",
    price: 150,
    rating: 3.4,
    image: "https://i.pinimg.com/736x/f1/ea/1e/f1ea1e4c32e93889ee45a7b4af269c6d.jpg",
    hight: "300px",
  },
  {
    title: "Summer Cloth",
    price: 120,
    rating: 3.2,
    image: "https://i.pinimg.com/736x/ef/fb/78/effb7836aaa1e3881e2780cdbed9b4e6.jpg",
    hight: "480px",
  },
  {
    title: "Water Bottle",
    price: 67,
    rating: 4.2,
    image: "https://i.pinimg.com/736x/f4/7d/f9/f47df99d5754e383b85488dbbafafc63.jpg",
    hight: "380px",
  },
  {
    title: "Cap",
    price: 67,
    rating: 4.2,
    image: "https://i.pinimg.com/736x/0b/18/83/0b1883370cc52896665c693cfba98e09.jpg",
    hight: "280px",
  },
];

const ProductList = () => {
  return (
    <motion.div
      className="product-list"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: 0.15
          }
        }
      }}
    >
      {products.map((item, index) => (
        <motion.div
          key={index}
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
          }}
          whileHover={{ y: -5 }}
        >
          <ProductCard product={item} />
        </motion.div>
      ))}
    </motion.div>
  );
};

export default ProductList;
