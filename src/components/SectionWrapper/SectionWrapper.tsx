"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface Props {
  children: ReactNode;
  id?: string;
  className?: string;
}

export default function SectionWrapper({ children, id, className = "" }: Props) {
  return (
    <motion.section
      id={id}
      className={`px-4 sm:px-6 lg:px-12 ${className}`}
      style={{ paddingTop: "3rem", paddingBottom: "3rem" }}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <div style={{ maxWidth: 1200, marginLeft: 'auto', marginRight: 'auto', width: '100%' }}>{children}</div>
    </motion.section>
  );
}
