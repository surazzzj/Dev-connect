import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef } from "react";

export default function MouseSpotlight() {
  const ref = useRef(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const x = useSpring(mouseX, {
    stiffness: 180,
    damping: 25,
  });

  const y = useSpring(mouseY, {
    stiffness: 180,
    damping: 25,
  });

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    const handleMove = (e) => {
      const rect = element.getBoundingClientRect();

      mouseX.set(e.clientX - rect.left);
      mouseY.set(e.clientY - rect.top);
    };

    element.addEventListener("mousemove", handleMove);

    return () => {
      element.removeEventListener("mousemove", handleMove);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="
        absolute
        inset-0
        overflow-hidden
        pointer-events-none
        hidden
        lg:block
      "
    >
      <motion.div
        style={{
          left: x,
          top: y,
        }}
        className="
          absolute
          h-[420px]
          w-[420px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-gradient-to-br
          from-fuchsia-500/18
          via-violet-500/12
          to-cyan-400/18
          blur-[120px]
        "
      />
    </div>
  );
}