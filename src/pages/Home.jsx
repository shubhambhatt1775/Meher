
import HeroSection from "../components/HeroSection";
import IntroBanner from "../components/IntroBanner";
import TopSelling from "../components/Topselling";
import WhyChooseUsSection from "../components/WhyChooseUsSection";
import LeatherBagBanner from "../components/LeatherBagBanner";
import AllProductsSection from "../components/AllProductsSection";
import HappyClients from "../components/HappyClients";
import { motion } from 'framer-motion';

const Home = () => {
    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <HeroSection />
            <IntroBanner />
            <TopSelling />
            <WhyChooseUsSection />
            <LeatherBagBanner />
            <AllProductsSection />
            <HappyClients />
        </motion.div>
    );
};

export default Home;
