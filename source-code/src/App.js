import React, { useEffect, useRef } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Lenis from "lenis";
import { LanguageProvider } from "@/context/LanguageContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import HomePage from "@/pages/HomePage";
import AboutPage from "@/pages/AboutPage";
import ServicesPage from "@/pages/ServicesPage";
import ResidentialCarePage from "@/pages/ResidentialCarePage";
import HomeNursingPage from "@/pages/HomeNursingPage";
import HospitalCarePage from "@/pages/HospitalCarePage";
import ProfessionalsPage from "@/pages/ProfessionalsPage";
import GalleryPage from "@/pages/GalleryPage";
import FaqPage from "@/pages/FaqPage";
import ContactPage from "@/pages/ContactPage";
import PrivacyPage from "@/pages/PrivacyPage";

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }
    static getDerivedStateFromError() {
        return { hasError: true };
    }
    render() {
        if (this.state.hasError) {
            return (
                <div style={{ padding: "120px 24px", textAlign: "center", fontFamily: "sans-serif" }}>
                    <h1 style={{ color: "#174C35" }}>Something went wrong</h1>
                    <p>Please refresh the page. If the problem persists, contact us on 076 224 8863.</p>
                </div>
            );
        }
        return this.props.children;
    }
}

const ScrollToTop = () => {
    const { pathname } = useLocation();
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);
    return null;
};

const SmoothScroll = () => {
    const lenisRef = useRef(null);
    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
        lenisRef.current = lenis;
        let rafId;
        const raf = (time) => {
            lenis.raf(time);
            rafId = requestAnimationFrame(raf);
        };
        rafId = requestAnimationFrame(raf);
        return () => {
            cancelAnimationFrame(rafId);
            lenis.destroy();
        };
    }, []);
    return null;
};

function App() {
    return (
        <ErrorBoundary>
            <LanguageProvider>
                <SmoothScroll />
                <BrowserRouter>
                    <ScrollToTop />
                    <Header />
                    <main className="pb-16 sm:pb-0">
                        <Routes>
                            <Route path="/" element={<HomePage />} />
                            <Route path="/about" element={<AboutPage />} />
                            <Route path="/services" element={<ServicesPage />} />
                            <Route path="/residential-care" element={<ResidentialCarePage />} />
                            <Route path="/home-nursing" element={<HomeNursingPage />} />
                            <Route path="/hospital-care" element={<HospitalCarePage />} />
                            <Route path="/professionals" element={<ProfessionalsPage />} />
                            <Route path="/gallery" element={<GalleryPage />} />
                            <Route path="/faq" element={<FaqPage />} />
                            <Route path="/contact" element={<ContactPage />} />
                            <Route path="/privacy-policy" element={<PrivacyPage />} />
                            <Route path="*" element={<HomePage />} />
                        </Routes>
                    </main>
                    <Footer />
                    <FloatingActions />
                </BrowserRouter>
            </LanguageProvider>
        </ErrorBoundary>
    );
}

export default App;
