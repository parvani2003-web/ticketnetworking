import React from "react";
import { motion } from "framer-motion";

const AnimatedBackground = () => (
  <motion.div
    className="absolute inset-0 w-full h-full animate-gradient"
    style={{
      background: "linear-gradient(135deg, #bfdbfe 0%, #a7f3d0 100%)",
      zIndex: 0,
      backgroundSize: "200% 200%",
    }}
    animate={{
      backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
    }}
    transition={{
      duration: 15,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  />
);

export default AnimatedBackground;
