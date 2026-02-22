"use client";

import { motion } from "framer-motion";

export const BorderBeam = () => {
    return (
        <div className="absolute inset-x-0 bottom-0 h-[2px] w-full bg-gradient-to-r from-transparent via-orange-500 to-transparent pointer-events-none opacity-50 overflow-hidden">
            <motion.div
                className="w-full h-full bg-orange-500 shadow-[0_0_15px_rgba(249,115,22,1)]"
                animate={{
                    x: ["-100%", "100%"]
                }}
                transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "linear"
                }}
            />
        </div>
    );
};
