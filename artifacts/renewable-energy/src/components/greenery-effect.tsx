import { useEffect, useRef } from "react";

interface Leaf {
  x: number;
  y: number;
  size: number;
  opacity: number;
  speed: number;
  drift: number;
  rotation: number;
  rotationSpeed: number;
  type: number;
  hue: number;
}

const leafPaths = [
  "M10,0 C15,5 15,15 10,20 C5,15 5,5 10,0Z",
  "M10,0 C20,5 22,15 10,22 C-2,15 0,5 10,0Z",
  "M10,0 Q20,5 15,15 Q10,22 5,15 Q0,5 10,0Z",
  "M12,0 C20,4 22,12 16,18 Q10,24 4,18 C-2,12 4,4 12,0Z",
  "M10,1 C16,1 20,6 19,12 C18,18 12,22 8,20 C2,18 0,12 2,6 C4,2 8,1 10,1Z",
];

export default function GreeneryEffect({ density = 12 }: { density?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const leavesRef = useRef<Leaf[]>([]);
  const animFrameRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const createLeaf = (startFromTop = false): Leaf => ({
      x: Math.random() * canvas.width,
      y: startFromTop ? -40 : Math.random() * canvas.height,
      size: 8 + Math.random() * 18,
      opacity: 0.15 + Math.random() * 0.35,
      speed: 0.4 + Math.random() * 0.8,
      drift: (Math.random() - 0.5) * 0.6,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.03,
      type: Math.floor(Math.random() * leafPaths.length),
      hue: 120 + Math.random() * 50,
    });

    leavesRef.current = Array.from({ length: density }, () => createLeaf(false));

    const drawLeaf = (leaf: Leaf) => {
      ctx.save();
      ctx.translate(leaf.x, leaf.y);
      ctx.rotate(leaf.rotation);
      ctx.globalAlpha = leaf.opacity;

      const path = new Path2D(leafPaths[leaf.type]);
      ctx.scale(leaf.size / 12, leaf.size / 12);
      ctx.translate(-10, -10);

      const grad = ctx.createLinearGradient(0, 0, 0, 24);
      grad.addColorStop(0, `hsl(${leaf.hue}, 70%, 55%)`);
      grad.addColorStop(1, `hsl(${leaf.hue + 20}, 60%, 35%)`);
      ctx.fillStyle = grad;
      ctx.fill(path);

      ctx.restore();
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      leavesRef.current.forEach((leaf, i) => {
        leaf.y += leaf.speed;
        leaf.x += leaf.drift + Math.sin(leaf.y * 0.01) * 0.4;
        leaf.rotation += leaf.rotationSpeed;

        if (leaf.y > canvas.height + 50) {
          leavesRef.current[i] = createLeaf(true);
        }

        drawLeaf(leaf);
      });

      animFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 1 }}
    />
  );
}
