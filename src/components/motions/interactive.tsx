import { motion } from "motion/react";

const InteractiveButtons = () => {
  return (
    <motion.button
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.9, y: 1 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      Hello World!
    </motion.button>
  );
};

export default InteractiveButtons;
