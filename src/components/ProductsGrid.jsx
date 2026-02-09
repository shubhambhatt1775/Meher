import './ProductsGrid.css'
import { motion } from 'framer-motion'

const ProductsGrid = () => {

  const products = [
    {
      title: "Winter cloth collection",
      price: "$325.00",
      image: "https://i.pinimg.com/736x/95/dd/a2/95dda2d4a9956df01584b0e70d572e59.jpg",
    },
    {
      title: "Our all colorful cap",
      price: "$250.00",
      image: "https://i.pinimg.com/736x/62/52/de/6252de5cac62df9778c8bd6f71ba37f4.jpg",
    },
    {
      title: "Handphone collection",
      price: "$320.00",
      image: "https://i.pinimg.com/1200x/93/30/03/93300382a3df1e82d5974e7e1dfbf24c.jpg",
    },
    {
      title: "New shoes",
      price: "$289.00",
      image: "https://i.pinimg.com/1200x/b7/80/7e/b7807e0a501443c7c783a8280d446fc8.jpg",
    },
    {
      title: "Fashionable women bag",
      price: "$750.00",
      image: "https://i.pinimg.com/736x/4b/bc/b2/4bbcb2ae381ad982475f74f9bc22d16d.jpg",
    },
    {
      title: "Luxuries table lamp",
      price: "$220.00",
      image: "https://i.pinimg.com/1200x/76/86/fa/7686fa4053f948a2c1e0b3ab3683cc8c.jpg",
    },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariant = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <motion.div
      className="products-grid-container"
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
    >
      {products.map((item, index) => (
        <motion.div
          key={index}
          className="product-grid-card"
          variants={itemVariant}
          whileHover={{ y: -10 }}
        >
          <div className="grid-image-container">
            <img
              src={item.image}
              alt={item.title}
              className="grid-product-image"
            />
          </div>
          <div className="grid-product-title">
            {item.title}
          </div>
          <div className="grid-product-footer">
            <div className="grid-product-rating">
              ★ ★ ★ ★ ★
            </div>
            <div className="grid-product-price">
              {item.price}
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default ProductsGrid;
