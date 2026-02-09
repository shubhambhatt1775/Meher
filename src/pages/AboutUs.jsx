
import { motion } from 'framer-motion';

const AboutUs = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
                padding: "80px 20px",
                maxWidth: "1000px",
                margin: "0 auto",
                textAlign: "center",
                fontFamily: "Arial, sans-serif"
            }}
        >
            <motion.h1
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
                style={{ fontSize: "3rem", marginBottom: "30px" }}
            >
                About Meher
            </motion.h1>

            <motion.p
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                style={{ fontSize: "1.2rem", lineHeight: "1.6", color: "#555", marginBottom: "50px" }}
            >
                At Meher, we believe in the timeless elegance of quality craftsmanship.
                Our journey began with a simple passion: to create products that are not just possessions,
                but companions to your lifestyle.
            </motion.p>

            <motion.div
                style={{
                    width: "100%",
                    height: "400px",
                    borderRadius: "20px",
                    overflow: "hidden",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.1)"
                }}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
            >
                <img
                    src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop"
                    alt="About Us Store"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
            </motion.div>

            <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: '60px', flexWrap: 'wrap', gap: '30px' }}>
                <div style={{ maxWidth: '300px' }}>
                    <h3>Our Mission</h3>
                    <p>To provide sustainable, high-quality fashion that empowers individuals to express their unique style.</p>
                </div>
                <div style={{ maxWidth: '300px' }}>
                    <h3>Our Vision</h3>
                    <p>To be a global leader in ethical fashion, setting new standards for quality and sustainability.</p>
                </div>
            </div>
        </motion.div>
    );
};

export default AboutUs;
