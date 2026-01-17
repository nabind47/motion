import { motion, AnimatePresence } from "motion/react";
import { Route, Routes, useLocation } from "react-router";
import App from "./App";

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageTransition>
              <App />
            </PageTransition>
          }
        />
        <Route
          path="/about"
          element={
            <PageTransition>
              <div>About Page</div>
            </PageTransition>
          }
        />
      </Routes>
    </AnimatePresence>
  );
};

function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <motion.main
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      {children}
    </motion.main>
  );
}

export default AnimatedRoutes;
