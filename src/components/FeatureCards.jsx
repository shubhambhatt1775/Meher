import FeatureCard from "./FeatureCard";
import { motion } from 'framer-motion';

const FeatureCards = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariant = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      style={{
        marginTop: "30px",
        display: "flex",
        gap: "20px",
        flexWrap: "wrap",
      }}
    >
      <motion.div variants={itemVariant} style={{ flex: "1", minWidth: "250px" }}>
        <FeatureCard
          title="100% Authentic Product"
          desc="Prominently display a clear '100% Authentic Guarantee'"
        />
      </motion.div>

      <motion.div variants={itemVariant} style={{ flex: "1", minWidth: "250px" }}>
        <FeatureCard
          title="Free & Easy Return"
          desc="Provide customers with prepaid return labels"
        />
      </motion.div>

      <motion.div variants={itemVariant} style={{ flex: "1", minWidth: "250px" }}>
        <FeatureCard
          title="Safe Payments"
          desc="Use fraud detection tools to identify suspicious activity"
        />
      </motion.div>

      {/* Promo Card */}
      <motion.div
        variants={itemVariant}
        style={{
          flex: "1",
          minWidth: "250px",
          borderRadius: "20px",
          height: "250px",
          overflow: "hidden",
        }}
        whileHover={{ scale: 1.02 }}
      >
        <img
          src="https://i.pinimg.com/736x/d9/24/63/d9246399a6bcbed3c29ed4ac22e0e344.jpg"
          alt="Summer Cloth"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </motion.div>
    </motion.div>
  );
};

export default FeatureCards;
