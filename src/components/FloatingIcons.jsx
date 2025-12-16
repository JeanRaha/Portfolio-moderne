import React from "react";
import { motion } from "framer-motion";
import {
  SiReact,
  SiTailwindcss,
  SiFlutter,
  SiLaravel,
  SiPython,
  SiPostgresql,
  SiGit,
} from "react-icons/si";

const icons = [
  { component: SiReact, size: 50, color: "#61DBFB", top: "10%", left: "5%", delay: 0 },
  { component: SiTailwindcss, size: 50, color: "#38B2AC", top: "20%", right: "10%", delay: 0.3 },
  { component: SiFlutter, size: 50, color: "#02569B", bottom: "25%", left: "15%", delay: 0.6 },
  { component: SiLaravel, size: 50, color: "#FF2D20", bottom: "10%", right: "20%", delay: 0.9 },
  { component: SiPython, size: 50, color: "#FFD43B", top: "50%", left: "50%", delay: 1.2 },
  { component: SiPostgresql, size: 50, color: "#336791", top: "35%", right: "40%", delay: 1.5 },
  { component: SiGit, size: 50, color: "#F05032", bottom: "5%", left: "70%", delay: 1.8 },
];

export default function FloatingIconsProStatic() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      {icons.map((icon, index) => {
        const Icon = icon.component;

        return (
          <motion.div
            key={index}
            className="absolute"
            style={{
              top: icon.top,
              left: icon.left,
              right: icon.right,
              bottom: icon.bottom,
            }}
            animate={{
              y: [0, -10, 0], // léger flottement vertical
              scale: [1, 1.1, 1], // pulsation subtile
            }}
            transition={{
              duration: 4 + index * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: icon.delay,
            }}
          >
            <Icon size={icon.size} color={icon.color} className="drop-shadow-xl" />
            {/* Glow subtil */}
            <div
              className="absolute w-14 h-14 rounded-full blur-3xl -z-10"
              style={{ backgroundColor: icon.color, opacity: 0.2 }}
            />
          </motion.div>
        );
      })}
    </div>
  );
}
