"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView, useAnimation, Variant } from "framer-motion";

type Direction = "up" | "down" | "left" | "right";

interface AnimatedContentProps {
    children: React.ReactNode;
    distance?: number;
    direction?: Direction;
    delay?: number;
    duration?: number;
    className?: string;
    animateOnce?: boolean;
}

export const AnimatedContent = ({
    children,
    distance = 50,
    direction = "up",
    delay = 0,
    duration = 0.5,
    className = "",
    animateOnce = true,
}: AnimatedContentProps) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: animateOnce, amount: 0.2 });
    const controls = useAnimation();

    useEffect(() => {
        if (isInView) {
            controls.start("visible");
        } else if (!animateOnce) {
            controls.start("hidden");
        }
    }, [isInView, controls, animateOnce]);

    const getInitialPosition = () => {
        switch (direction) {
            case "up":
                return { y: distance };
            case "down":
                return { y: -distance };
            case "left":
                return { x: distance };
            case "right":
                return { x: -distance };
            default:
                return { y: distance };
        }
    };

    const variants = {
        hidden: {
            opacity: 0,
            ...getInitialPosition(),
        },
        visible: {
            opacity: 1,
            x: 0,
            y: 0,
            transition: {
                duration,
                delay,
                ease: "easeOut",
            },
        },
    };

    return (
        <motion.div
            ref={ref}
            initial="hidden"
            animate={controls}
            variants={variants}
            className={className}
        >
            {children}
        </motion.div>
    );
};
