
import { motion } from 'framer-motion';

const Overview = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
                padding: "60px 20px",
                maxWidth: "1200px",
                margin: "0 auto",
                fontFamily: "Arial, sans-serif"
            }}
        >
            <h1 style={{ textAlign: "center", marginBottom: "40px", fontSize: "3rem" }}>Platform Overview</h1>

            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "40px", alignItems: "center" }}>
                <motion.div
                    style={{ flex: "1 1 400px" }}
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 style={{ fontSize: "2rem", marginBottom: "20px" }}>Seamless Shopping Experience</h2>
                    <p style={{ fontSize: "1.1rem", lineHeight: "1.6", color: "#555", marginBottom: "20px" }}>
                        Our platform is designed to provide you with an intuitive and delightful shopping journey.
                        From browsing our curated collections to a secure checkout, we've optimized every step.
                    </p>
                    <ul style={{ listStyle: "none", padding: 0 }}>
                        <li style={{ marginBottom: "10px", display: "flex", alignItems: "center" }}>✅ Fast & Secure Checkout</li>
                        <li style={{ marginBottom: "10px", display: "flex", alignItems: "center" }}>✅ Real-time Order Tracking</li>
                        <li style={{ marginBottom: "10px", display: "flex", alignItems: "center" }}>✅ 24/7 Customer Support</li>
                    </ul>
                </motion.div>

                <motion.div
                    style={{ flex: "1 1 400px", borderRadius: "20px", overflow: "hidden", boxShadow: "0 10px 30px rgba(0,0,0,0.1)" }}
                    initial={{ x: 50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.8 }}
                >
                    <img
                        src="https://images.unsplash.com/photo-1556742049-0934605f3271?q=80&w=2070&auto=format&fit=crop"
                        alt="Shopping Experience"
                        style={{ width: "100%", display: "block", objectFit: "cover", height: "100%" }}
                    />
                </motion.div>
            </div>
        </motion.div>
    );
};

export default Overview;
