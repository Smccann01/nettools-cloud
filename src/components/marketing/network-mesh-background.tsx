"use client";

import { useEffect, useRef } from "react";

import { cn } from "@/components/ui/button";

type NetworkMeshBackgroundProps = {
  className?: string;
};

type MeshNode = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  phase: number;
};

type Dimensions = {
  height: number;
  width: number;
};

const NODE_COUNT = 38;
const CONNECTION_DISTANCE = 185;
const TRIANGLE_DISTANCE = 150;
const TRIANGLE_OPACITY = 0.075;
const MIN_SPEED = 0.08;
const MAX_SPEED = 0.22;
const NODE_MIN_RADIUS = 1.9;
const NODE_MAX_RADIUS = 3.2;
const GLOW_BLUR = 14;
const MAX_TRIANGLES = 24;

export function NetworkMeshBackground({ className }: NetworkMeshBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) {
      return;
    }

    const context = canvas.getContext("2d");

    if (!context) {
      return;
    }

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const dimensions: Dimensions = { height: 0, width: 0 };
    let nodes: MeshNode[] = [];
    let animationFrame: number | undefined;
    let lastFrameTime = performance.now();
    let reduceMotion = motionQuery.matches;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      dimensions.width = Math.max(1, rect.width);
      dimensions.height = Math.max(1, rect.height);
      canvas.width = Math.round(dimensions.width * dpr);
      canvas.height = Math.round(dimensions.height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      nodes = createNodes(dimensions);
      drawScene(context, nodes, dimensions, 0, reduceMotion);
    };

    const render = (time: number) => {
      const delta = Math.min((time - lastFrameTime) / 16.67, 2);
      lastFrameTime = time;
      drawScene(context, nodes, dimensions, delta, reduceMotion);

      if (!reduceMotion) {
        animationFrame = requestAnimationFrame(render);
      }
    };

    const start = () => {
      if (animationFrame !== undefined) {
        cancelAnimationFrame(animationFrame);
      }

      lastFrameTime = performance.now();
      drawScene(context, nodes, dimensions, 0, reduceMotion);

      if (!reduceMotion) {
        animationFrame = requestAnimationFrame(render);
      }
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      reduceMotion = event.matches;
      start();
    };

    resize();
    start();
    window.addEventListener("resize", resize);
    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      window.removeEventListener("resize", resize);
      motionQuery.removeEventListener("change", handleMotionChange);

      if (animationFrame !== undefined) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden bg-[#03070d]", className)}
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(5,7,10,0.72)_0%,rgba(5,7,10,0.48)_42%,rgba(5,7,10,0.78)_100%)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/28 via-black/50 to-black/78" />
      <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#05070a] to-transparent" />
    </div>
  );
}

function createNodes({ height, width }: Dimensions) {
  return Array.from({ length: NODE_COUNT }, () => createNode(width, height));
}

function createNode(width: number, height: number): MeshNode {
  const sideBias = Math.random();
  let x: number;

  if (sideBias < 0.44) {
    x = randomBetween(-width * 0.04, width * 0.34);
  } else if (sideBias < 0.88) {
    x = randomBetween(width * 0.66, width * 1.04);
  } else {
    x = randomBetween(width * 0.2, width * 0.8);
  }

  const y = randomBetween(-height * 0.04, height * 1.04);
  const speed = randomBetween(MIN_SPEED, MAX_SPEED);
  const angle = randomBetween(0, Math.PI * 2);

  return {
    x: clamp(x, 0, width),
    y: clamp(y, 0, height),
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    radius: randomBetween(NODE_MIN_RADIUS, NODE_MAX_RADIUS),
    phase: randomBetween(0, Math.PI * 2),
  };
}

function drawScene(
  context: CanvasRenderingContext2D,
  nodes: MeshNode[],
  { height, width }: Dimensions,
  delta: number,
  reduceMotion: boolean,
) {
  context.clearRect(0, 0, width, height);
  drawBackground(context, width, height);

  if (!reduceMotion) {
    updateNodes(nodes, width, height, delta);
  }

  drawTriangles(context, nodes);
  drawConnections(context, nodes);
  drawNodes(context, nodes);
}

function drawBackground(context: CanvasRenderingContext2D, width: number, height: number) {
  const gradient = context.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, "#02050a");
  gradient.addColorStop(0.48, "#06101d");
  gradient.addColorStop(1, "#010307");
  context.fillStyle = gradient;
  context.fillRect(0, 0, width, height);
}

function updateNodes(nodes: MeshNode[], width: number, height: number, delta: number) {
  for (const node of nodes) {
    node.phase += 0.006 * delta;
    node.x += node.vx * delta;
    node.y += node.vy * delta;

    if (node.x <= 0 || node.x >= width) {
      node.x = clamp(node.x, 0, width);
      node.vx *= -1;
    }

    if (node.y <= 0 || node.y >= height) {
      node.y = clamp(node.y, 0, height);
      node.vy *= -1;
    }
  }
}

function drawTriangles(context: CanvasRenderingContext2D, nodes: MeshNode[]) {
  let drawn = 0;

  for (let i = 0; i < nodes.length - 2; i += 1) {
    for (let j = i + 1; j < nodes.length - 1; j += 1) {
      const distanceIJ = distance(nodes[i], nodes[j]);

      if (distanceIJ > TRIANGLE_DISTANCE) {
        continue;
      }

      for (let k = j + 1; k < nodes.length; k += 1) {
        const distanceIK = distance(nodes[i], nodes[k]);
        const distanceJK = distance(nodes[j], nodes[k]);

        if (distanceIK > TRIANGLE_DISTANCE || distanceJK > TRIANGLE_DISTANCE) {
          continue;
        }

        const averageDistance = (distanceIJ + distanceIK + distanceJK) / 3;
        const closeness = 1 - averageDistance / TRIANGLE_DISTANCE;
        const alpha = TRIANGLE_OPACITY * closeness;

        context.beginPath();
        context.moveTo(nodes[i].x, nodes[i].y);
        context.lineTo(nodes[j].x, nodes[j].y);
        context.lineTo(nodes[k].x, nodes[k].y);
        context.closePath();
        context.fillStyle = `rgba(76, 205, 255, ${alpha.toFixed(3)})`;
        context.fill();

        drawn += 1;

        if (drawn >= MAX_TRIANGLES) {
          return;
        }
      }
    }
  }
}

function drawConnections(context: CanvasRenderingContext2D, nodes: MeshNode[]) {
  context.save();
  context.lineWidth = 1;
  context.shadowBlur = GLOW_BLUR;
  context.shadowColor = "rgba(86, 203, 255, 0.38)";

  for (let i = 0; i < nodes.length - 1; i += 1) {
    for (let j = i + 1; j < nodes.length; j += 1) {
      const connectionDistance = distance(nodes[i], nodes[j]);

      if (connectionDistance > CONNECTION_DISTANCE) {
        continue;
      }

      const alpha = (1 - connectionDistance / CONNECTION_DISTANCE) * 0.36;
      context.beginPath();
      context.moveTo(nodes[i].x, nodes[i].y);
      context.lineTo(nodes[j].x, nodes[j].y);
      context.strokeStyle = `rgba(102, 214, 255, ${alpha.toFixed(3)})`;
      context.stroke();
    }
  }

  context.restore();
}

function drawNodes(context: CanvasRenderingContext2D, nodes: MeshNode[]) {
  context.save();
  context.shadowBlur = GLOW_BLUR;
  context.shadowColor = "rgba(113, 225, 255, 0.7)";

  for (const node of nodes) {
    const pulse = Math.sin(node.phase) * 0.18;
    const radius = node.radius + pulse;

    context.beginPath();
    context.arc(node.x, node.y, Math.max(1.4, radius), 0, Math.PI * 2);
    context.fillStyle = "rgba(126, 232, 255, 0.94)";
    context.fill();

    context.beginPath();
    context.arc(node.x, node.y, Math.max(3.2, radius * 2.25), 0, Math.PI * 2);
    context.fillStyle = "rgba(80, 190, 255, 0.1)";
    context.fill();
  }

  context.restore();
}

function distance(a: MeshNode, b: MeshNode) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function randomBetween(min: number, max: number) {
  return min + Math.random() * (max - min);
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}
