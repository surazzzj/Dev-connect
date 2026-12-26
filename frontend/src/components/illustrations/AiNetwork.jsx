import { motion } from "framer-motion";

const dots = [
  [20, 30],
  [90, 70],
  [160, 35],
  [70, 140],
  [180, 150],
];

export default function AiNetwork() {
  return (
    <div className="relative h-40 w-full overflow-hidden rounded-2xl">

      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 220 180"
      >
        {dots.map((a, i) =>
          dots.map((b, j) =>
            i < j ? (
              <line
                key={`${i}-${j}`}
                x1={a[0]}
                y1={a[1]}
                x2={b[0]}
                y2={b[1]}
                stroke="rgba(255,255,255,.15)"
              />
            ) : null
          )
        )}
      </svg>

      {dots.map((dot, index) => (
        <motion.div
          key={index}
          animate={{
            scale: [1, 1.4, 1],
          }}
          transition={{
            repeat: Infinity,
            delay: index * .3,
            duration: 2,
          }}
          className="absolute h-4 w-4 rounded-full bg-fuchsia-400 shadow-[0_0_20px_#d946ef]"
          style={{
            left: dot[0],
            top: dot[1],
          }}
        />
      ))}
    </div>
  );
}