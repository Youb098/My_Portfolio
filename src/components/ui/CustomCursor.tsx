"use client";
import { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";

export function CustomCursor() {
    const [visible, setVisible] = useState(false);
    const springConfig = { damping: 25, stiffness: 300 };
    const x = useSpring(0, springConfig);
    const y = useSpring(0, springConfig);

    useEffect(() => {
        const move = (e: MouseEvent) => {
            x.set(e.clientX);
            y.set(e.clientY);
            if (!visible) setVisible(true);
        };
        const hide = () => setVisible(false);
        window.addEventListener("mousemove", move);
        window.addEventListener("mouseleave", hide);
        return () => {
            window.removeEventListener("mousemove", move);
            window.removeEventListener("mouseleave", hide);
        };
    }, [x, y, visible]);

    return (
        <motion.div
            className="fixed w-3 h-3 rounded-full pointer-events-none z-[9999] mix-blend-difference"
            style={{
                x,
                y,
                translateX: "-50%",
                translateY: "-50%",
                backgroundColor: "#6C63FF",
                opacity: visible ? 1 : 0,
            }}
        />
    );
}
