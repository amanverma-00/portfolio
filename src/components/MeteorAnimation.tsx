import styles from "./MeteorAnimation.module.css";

// Offset the trails to spread them throughout the animation cycle.
const trails = [
  { left: "35%", top: "-4%", animationDelay: "-1s" },
  { left: "99%", top: "44%", animationDelay: "-8s" },
  { left: "80%", top: "-6%", animationDelay: "-5s" },
  { left: "24%", top: "62%", animationDelay: "-11s" },
  { left: "62%", top: "51%", animationDelay: "-3s" },
  { left: "95%", top: "8%", animationDelay: "-12.5s" },
  { left: "46%", top: "34%", animationDelay: "-6.5s" },
  { left: "78%", top: "68%", animationDelay: "-9.5s" },
  { left: "54%", top: "5%", animationDelay: "-2s" },
  { left: "89%", top: "36%", animationDelay: "-4s" },
  { left: "29%", top: "22%", animationDelay: "-8.8s" },
  { left: "57%", top: "70%", animationDelay: "-11.8s" },
  { left: "42%", top: "48%", animationDelay: "-0.3s" },
  { left: "94%", top: "59%", animationDelay: "-5.7s" },
  { left: "67%", top: "16%", animationDelay: "-7.2s" },
  { left: "39%", top: "3%", animationDelay: "-10.2s" },
];

export default function MeteorAnimation() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {trails.map((trail) => (
        <span key={trail.left} className={styles.meteor} style={trail} />
      ))}
    </div>
  );
}
