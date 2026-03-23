// src/components/ui/AnimatedText/AnimatedText.jsx
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const AnimatedText = ({ 
  text, 
  className = "", 
  once = true,
  delay = 0,
  type = "word", // word, letter, line
  animation = "fadeUp" // fadeUp, fadeIn, scale, slideIn
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once, amount: 0.5 });

  // Split text based on type
  const splitText = () => {
    if (type === "word") {
      return text.split(" ").map((word, i) => ({ type: "word", value: word, index: i }));
    } else if (type === "letter") {
      return text.split("").map((letter, i) => ({ type: "letter", value: letter, index: i }));
    }
    return [{ type: "line", value: text, index: 0 }];
  };

  const elements = splitText();

  // Animation variants
  const getVariants = () => {
    switch (animation) {
      case "fadeIn":
        return {
          hidden: { opacity: 0 },
          visible: { opacity: 1 }
        };
      case "scale":
        return {
          hidden: { opacity: 0, scale: 0.8 },
          visible: { opacity: 1, scale: 1 }
        };
      case "slideIn":
        return {
          hidden: { opacity: 0, x: -50 },
          visible: { opacity: 1, x: 0 }
        };
      default: // fadeUp
        return {
          hidden: { opacity: 0, y: 30 },
          visible: { opacity: 1, y: 0 }
        };
    }
  };

  const variants = getVariants();

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <div className="flex flex-wrap">
        {elements.map((element, idx) => (
          <motion.span
            key={idx}
            custom={idx}
            variants={variants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            transition={{
              duration: 0.5,
              delay: delay + idx * 0.05,
              ease: [0.33, 1, 0.68, 1]
            }}
            className={`
              inline-block 
              ${element.type === "word" ? "mr-2" : ""}
              ${element.type === "letter" ? "inline-block" : ""}
            `}
          >
            {element.value}
            {element.type === "word" && element.index !== elements.length - 1 && "\u00A0"}
          </motion.span>
        ))}
      </div>
    </div>
  );
};

// Staggered text for paragraphs
export const StaggeredText = ({ children, className = "", delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: delay
      }
    }
  };

  const childVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className={className}
    >
      {React.Children.map(children, (child, i) => (
        <motion.div key={i} variants={childVariants}>
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
};

export default AnimatedText;