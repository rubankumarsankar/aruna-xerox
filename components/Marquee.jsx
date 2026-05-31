"use client";
import { motion } from "framer-motion";

export default function Marquee({ text }) {
  return (
    <div style={{
      overflow: 'hidden',
      whiteSpace: 'nowrap',
      width: '100%',
      borderTop: '1px solid rgba(255,255,255,0.2)',
      borderBottom: '1px solid rgba(255,255,255,0.2)',
      padding: '1rem 0',
      background: 'var(--bg-main)',
      display: 'flex'
    }}>
      <motion.div
        initial={{ x: 0 }}
        animate={{ x: "-50%" }}
        transition={{ ease: "linear", duration: 20, repeat: Infinity }}
        style={{ display: 'flex', whiteSpace: 'nowrap' }}
      >
        <h2 style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', textTransform: 'uppercase', marginRight: '2rem', color: 'transparent', WebkitTextStroke: '1px rgba(255,255,255,0.4)' }}>
          {text} {text} {text} {text} {text} {text}
        </h2>
      </motion.div>
    </div>
  );
}
