import { motion, useReducedMotion } from "framer-motion";

// Scroll reveal wrapper: gentle fade + rise, fires once, respects reduced motion.
export default function Reveal({ children, delay = 0, y = 28, className = "", once = true }) {
    const reduce = useReducedMotion();
    return (
        <motion.div
            className={className}
            initial={reduce ? { opacity: 1 } : { opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once, amount: 0.15 }}
            transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
        >
            {children}
        </motion.div>
    );
}
