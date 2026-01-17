import { motion } from "motion/react";

const Text = ({ title }: { title: string }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -100 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 100 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <h1>{title}</h1>
    </motion.div>
  );
};

export default Text;
