"use client";

import { motion } from "framer-motion";

export default function Reveal({ children, delay = 0, className = "", direction = "up", type = "standard" }) {
  let initial = { opacity: 0 };
  let whileInView = { opacity: 1 };
  let transition = { duration: 1.2, ease: [0.22, 1, 0.36, 1], delay };
  
  if (type === "standard") {
    initial.filter = "blur(12px)";
    whileInView.filter = "blur(0px)";
    if (direction === "up") { initial.y = 40; whileInView.y = 0; }
    else if (direction === "down") { initial.y = -40; whileInView.y = 0; }
    else if (direction === "left") { initial.x = -40; whileInView.x = 0; }
    else if (direction === "right") { initial.x = 40; whileInView.x = 0; }
    else if (direction === "scale") { initial.scale = 0.9; whileInView.scale = 1; }
  } 
  else if (type === "skew") {
    initial = { opacity: 0, y: 50, skewY: 5 };
    whileInView = { opacity: 1, y: 0, skewY: 0 };
  } 
  else if (type === "flip") {
    initial = { opacity: 0, y: 50, rotateX: -45, transformPerspective: 1000 };
    whileInView = { opacity: 1, y: 0, rotateX: 0, transformPerspective: 1000 };
  } 
  else if (type === "spring") {
    initial = { opacity: 0, y: 60 };
    whileInView = { opacity: 1, y: 0 };
    transition = { type: "spring", stiffness: 100, damping: 15, delay };
  } 
  else if (type === "zoom") {
    initial = { opacity: 0, scale: 0.8, filter: "blur(15px)" };
    whileInView = { opacity: 1, scale: 1, filter: "blur(0px)" };
  }

  return (
    <motion.div
      className={className}
      initial={initial}
      whileInView={whileInView}
      viewport={{ once: false, margin: "0px 0px -100px 0px" }}
      transition={transition}
    >
      {children}
    </motion.div>
  );
}
