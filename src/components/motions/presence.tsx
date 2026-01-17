import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const Presence = () => {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button onClick={() => setOpen((o) => !o)}>Toggle</button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5 }}
          >
            This is animated content!
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Presence;
