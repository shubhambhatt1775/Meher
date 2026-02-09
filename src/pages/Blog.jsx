
import { motion } from 'framer-motion';

const blogPosts = [
    {
        id: 1,
        title: "Top 5 Trends for Winter 2024",
        excerpt: "Discover the hottest styles keeping you warm and chic this season.",
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop",
        date: "Feb 10, 2024"
    },
    {
        id: 2,
        title: "Sustainable Fashion: Why It Matters",
        excerpt: "Learn how your clothing choices can positively impact the planet.",
        image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=2070&auto=format&fit=crop",
        date: "Feb 5, 2024"
    },
    {
        id: 3,
        title: "Caring for Your Leather Goods",
        excerpt: "Simple tips to ensure your leather products last a lifetime.",
        image: "https://images.unsplash.com/photo-1540221652346-e5dd6b50f3e7?q=80&w=2069&auto=format&fit=crop",
        date: "Jan 28, 2024"
    }
];

const Blog = () => {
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
            <h1 style={{ textAlign: "center", marginBottom: "50px", fontSize: "3rem" }}>Our Blog</h1>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "30px" }}>
                {blogPosts.map((post, index) => (
                    <motion.div
                        key={post.id}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.2 }}
                        whileHover={{ y: -10 }}
                        style={{
                            background: "#fff",
                            borderRadius: "15px",
                            overflow: "hidden",
                            boxShadow: "0 5px 15px rgba(0,0,0,0.05)"
                        }}
                    >
                        <div style={{ height: "200px", overflow: "hidden" }}>
                            <img src={post.image} alt={post.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                        </div>
                        <div style={{ padding: "20px" }}>
                            <span style={{ fontSize: "0.9rem", color: "#888" }}>{post.date}</span>
                            <h3 style={{ margin: "10px 0", fontSize: "1.5rem" }}>{post.title}</h3>
                            <p style={{ color: "#555", lineHeight: "1.5" }}>{post.excerpt}</p>
                            <button style={{
                                marginTop: "15px",
                                background: "none",
                                border: "none",
                                color: "black",
                                fontWeight: "bold",
                                cursor: "pointer",
                                borderBottom: "1px solid black"
                            }}>Read More</button>
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
};

export default Blog;
