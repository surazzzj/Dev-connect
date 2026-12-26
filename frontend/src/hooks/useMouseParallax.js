import { useEffect, useState } from "react";

export default function useMouseParallax(strength = 18) {
  const [transform, setTransform] = useState({
    x: 0,
    y: 0,
  });

  useEffect(() => {
    const handleMove = (e) => {
      const x =
        (e.clientX / window.innerWidth - 0.5) * strength;

      const y =
        (e.clientY / window.innerHeight - 0.5) * strength;

      setTransform({
        x,
        y,
      });
    };

    window.addEventListener("mousemove", handleMove);

    return () =>
      window.removeEventListener("mousemove", handleMove);
  }, [strength]);

  return transform;
}