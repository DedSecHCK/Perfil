import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

const RotatingText = ({
  texts,
  mainClassName,
  staggerFrom = "first",
  initial = { y: "100%" },
  animate = { y: 0 },
  exit = { y: "-120%" },
  staggerDuration = 0.025,
  splitLevelClassName = "",
  transition = { type: "spring", damping: 30, stiffness: 400 },
  rotationInterval = 2000
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % texts.length);
    }, rotationInterval);

    return () => clearInterval(interval);
  }, [texts.length, rotationInterval]);

  const splitText = (text) => {
    return text.split(' ').map((word, index) => (
      <motion.span
        key={index}
        className={splitLevelClassName}
        initial={initial}
        animate={animate}
        exit={exit}
        transition={{
          ...transition,
          delay: staggerFrom === "last" ? (text.split(' ').length - 1 - index) * staggerDuration : index * staggerDuration
        }}
      >
        {word}{' '}
      </motion.span>
    ));
  };

  return (
    <div className={mainClassName}>
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          {splitText(texts[currentIndex])}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default RotatingText;