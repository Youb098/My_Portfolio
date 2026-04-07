"use client";

import { motion, useReducedMotion } from "framer-motion";

interface AnimatedSectionProps {
    children: React.ReactNode;
    delay?: number;
    className?: string;
}

const variants = {
    hidden: { opacity: 0, y: 18 },
    visible: { opacity: 1, y: 0 },
};

export function AnimatedSection({
    children,
    delay = 0,
    className,
}: AnimatedSectionProps) {
    const shouldReduce = useReducedMotion();

    if (shouldReduce) {
        return <div className={className}>{children}</div>;
    }

    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-64px" }}
            transition={{
                duration: 0.45,
                delay,
                ease: [0, 0, 0.2, 1],
            }}
            variants={variants}
            className={className}
        >
            {children}
        </motion.div>
    );
}
