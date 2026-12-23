import { useEffect, useRef } from 'react';

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface Edge {
  a: number;
  b: number;
}

function createIcosahedron(radius: number): { vertices: Vec3[]; edges: Edge[] } {
  const phi = (1 + Math.sqrt(5)) / 2;
  const raw: Vec3[] = [
    { x: -1, y: phi, z: 0 },
    { x: 1, y: phi, z: 0 },
    { x: -1, y: -phi, z: 0 },
    { x: 1, y: -phi, z: 0 },
    { x: 0, y: -1, z: phi },
    { x: 0, y: 1, z: phi },
    { x: 0, y: -1, z: -phi },
    { x: 0, y: 1, z: -phi },
    { x: phi, y: 0, z: -1 },
    { x: phi, y: 0, z: 1 },
    { x: -phi, y: 0, z: -1 },
    { x: -phi, y: 0, z: 1 },
  ];

  const vertices = raw.map((v) => {
    const len = Math.hypot(v.x, v.y, v.z);
    return {
      x: (v.x / len) * radius,
      y: (v.y / len) * radius,
      z: (v.z / len) * radius,
    };
  });

  const edges: Edge[] = [];
  const edgeThreshold = (2 / Math.hypot(1, phi)) * radius * 1.05;
  for (let i = 0; i < vertices.length; i++) {
    for (let j = i + 1; j < vertices.length; j++) {
      const dist = Math.hypot(
        vertices[i].x - vertices[j].x,
        vertices[i].y - vertices[j].y,
        vertices[i].z - vertices[j].z
      );
      if (dist <= edgeThreshold) {
        edges.push({ a: i, b: j });
      }
    }
  }
  return { vertices, edges };
}

function createOrbitRing(radius: number, segments: number, tiltX: number, tiltZ: number): Vec3[] {
  const cosX = Math.cos(tiltX);
  const sinX = Math.sin(tiltX);
  const cosZ = Math.cos(tiltZ);
  const sinZ = Math.sin(tiltZ);
  const pts: Vec3[] = [];
  for (let i = 0; i < segments; i++) {
    const angle = (i / segments) * Math.PI * 2;
    let x = Math.cos(angle) * radius;
    let y = 0;
    let z = Math.sin(angle) * radius;
    // Tilt X
    const y1 = y * cosX - z * sinX;
    const z1 = y * sinX + z * cosX;
    // Tilt Z
    const x2 = x * cosZ - y1 * sinZ;
    const y2 = x * sinZ + y1 * cosZ;
    pts.push({ x: x2, y: y2, z: z1 });
  }
  return pts;
}

function createFloatingNodes(count: number, minR: number, maxR: number): Vec3[] {
  const nodes: Vec3[] = [];
  // Deterministic golden-spiral distribution so SSR/renders stay consistent
  for (let i = 0; i < count; i++) {
    const t = i / count;
    const inclination = Math.acos(1 - 2 * ((i + 0.5) / count));
    const azimuth = Math.PI * (1 + Math.sqrt(5)) * i;
    const r = minR + (maxR - minR) * ((Math.sin(i * 12.9898) * 0.5 + 0.5) * 0.75 + t * 0.25);
    nodes.push({
      x: r * Math.sin(inclination) * Math.cos(azimuth),
      y: r * Math.cos(inclination),
      z: r * Math.sin(inclination) * Math.sin(azimuth),
    });
  }
  return nodes;
}

function rotatePoint(p: Vec3, ax: number, ay: number): Vec3 {
  const cosY = Math.cos(ay);
  const sinY = Math.sin(ay);
  const x1 = p.x * cosY + p.z * sinY;
  const z1 = -p.x * sinY + p.z * cosY;

  const cosX = Math.cos(ax);
  const sinX = Math.sin(ax);
  const y2 = p.y * cosX - z1 * sinX;
  const z2 = p.y * sinX + z1 * cosX;

  return { x: x1, y: y2, z: z2 };
}

/**
 * Ambient 3D-projected wireframe icosahedron, orbital rings, and depth nodes
 * rendered on a crisp high-DPI Canvas 2D surface (no WebGL dependency).
 * Smoothly adapts to dark/light mode, cursor parallax, and prefers-reduced-motion.
 */
export function HeroScene3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const outerPoly = createIcosahedron(1.0);
    const innerPoly = createIcosahedron(0.56);
    const ringA = createOrbitRing(1.36, 72, Math.PI * 0.34, Math.PI * 0.12);
    const ringB = createOrbitRing(1.58, 72, -Math.PI * 0.28, -Math.PI * 0.18);
    const particles = createFloatingNodes(34, 1.12, 2.05);

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;

    let pointerTargetX = 0;
    let pointerTargetY = 0;
    let pointerX = 0;
    let pointerY = 0;
    let scrollTilt = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handlePointerMove = (event: PointerEvent) => {
      const nx = (event.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = (event.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
      pointerTargetX = nx * 0.42;
      pointerTargetY = ny * 0.32;
    };

    const handleScroll = () => {
      scrollTilt = Math.min(window.scrollY / 900, 1) * 0.65;
    };

    const project = (p: Vec3, cx: number, cy: number, scale: number) => {
      const fov = 4.6;
      const depth = fov / (fov + p.z);
      return {
        x: cx + p.x * scale * depth,
        y: cy + p.y * scale * depth,
        z: p.z,
        depth,
      };
    };

    const drawRing = (
      ring: Vec3[],
      ax: number,
      ay: number,
      cx: number,
      cy: number,
      scale: number,
      isDark: boolean,
      baseAlpha: number
    ) => {
      ctx.beginPath();
      for (let i = 0; i <= ring.length; i++) {
        const rotated = rotatePoint(ring[i % ring.length], ax, ay);
        const p = project(rotated, cx, cy, scale);
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.strokeStyle = isDark
        ? `rgba(34, 197, 94, ${baseAlpha})`
        : `rgba(22, 163, 74, ${baseAlpha * 1.15})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    };

    const drawFrame = (timeSec: number) => {
      ctx.clearRect(0, 0, width, height);
      const isDark = document.documentElement.classList.contains('dark');

      pointerX += (pointerTargetX - pointerX) * 0.05;
      pointerY += (pointerTargetY - pointerY) * 0.05;

      const isMobile = width < 900;
      const cx = isMobile ? width * 0.5 : width * 0.72;
      const cy = isMobile ? height * 0.66 : height * 0.48;
      const scale = Math.min(width, height) * (isMobile ? 0.28 : 0.34);

      const rotY = timeSec * 0.19 + pointerX;
      const rotX = timeSec * 0.09 + pointerY + scrollTilt * 0.5 + 0.25;

      // Subtle emerald depth rings
      drawRing(ringA, rotX * 0.9, rotY * 0.8, cx, cy, scale, isDark, isDark ? 0.2 : 0.18);
      drawRing(ringB, rotX * 0.6 + 0.4, -rotY * 0.55, cx, cy, scale, isDark, isDark ? 0.12 : 0.12);

      // Floating 3D depth nodes
      const projectedNodes = particles.map((node) => {
        const r = rotatePoint(node, rotX * 0.55, rotY * 0.65);
        return project(r, cx, cy, scale);
      });

      for (const n of projectedNodes) {
        const alpha = Math.max(0.08, Math.min(0.65, (1.8 - n.z) / 3.4));
        const radius = Math.max(1.1, n.depth * 2.2);
        ctx.beginPath();
        ctx.arc(n.x, n.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = isDark
          ? `rgba(34, 197, 94, ${alpha * 0.75})`
          : `rgba(22, 163, 74, ${alpha * 0.65})`;
        ctx.fill();
      }

      // Inner counter-rotating wireframe core
      const innerVerts = innerPoly.vertices.map((v) =>
        project(rotatePoint(v, -rotX * 0.8, -rotY * 1.15), cx, cy, scale)
      );
      for (const e of innerPoly.edges) {
        const a = innerVerts[e.a];
        const b = innerVerts[e.b];
        const avgZ = (a.z + b.z) * 0.5;
        const depthAlpha = Math.max(0.05, Math.min(0.32, (1.4 - avgZ) / 2.8));
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = isDark
          ? `rgba(255, 255, 255, ${depthAlpha * 0.45})`
          : `rgba(10, 10, 10, ${depthAlpha * 0.3})`;
        ctx.lineWidth = 0.85;
        ctx.stroke();
      }

      // Outer emerald wireframe icosahedron
      const outerVerts = outerPoly.vertices.map((v) =>
        project(rotatePoint(v, rotX, rotY), cx, cy, scale)
      );
      for (const e of outerPoly.edges) {
        const a = outerVerts[e.a];
        const b = outerVerts[e.b];
        const avgZ = (a.z + b.z) * 0.5;
        const depthAlpha = Math.max(0.08, Math.min(0.55, (1.5 - avgZ) / 2.5));
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = isDark
          ? `rgba(34, 197, 94, ${depthAlpha * 0.72})`
          : `rgba(22, 163, 74, ${depthAlpha * 0.6})`;
        ctx.lineWidth = Math.max(0.7, (1.6 - avgZ) * 0.65);
        ctx.stroke();
      }

      // Outer vertices glow dots
      for (const v of outerVerts) {
        const depthAlpha = Math.max(0.12, Math.min(0.85, (1.5 - v.z) / 2.3));
        const r = Math.max(1.4, v.depth * 2.8);
        ctx.beginPath();
        ctx.arc(v.x, v.y, r, 0, Math.PI * 2);
        ctx.fillStyle = isDark
          ? `rgba(34, 197, 94, ${depthAlpha * 0.85})`
          : `rgba(22, 163, 74, ${depthAlpha * 0.75})`;
        ctx.fill();
      }
    };

    resize();
    handleScroll();

    let startTime = performance.now();
    if (prefersReduced) {
      drawFrame(1.4);
    } else {
      const tick = (now: number) => {
        drawFrame((now - startTime) * 0.001);
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    }

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Re-render immediately on theme switch when motion is reduced
    const observer = new MutationObserver(() => {
      if (prefersReduced) drawFrame(1.4);
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
    />
  );
}
