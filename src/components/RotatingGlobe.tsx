import { useEffect, useRef, useState } from 'react';

// Key engineering hubs on Earth (lat, lon) — including Avenquo's Sri Lanka and USA Headquarters!
interface CityHub {
  name: string;
  tag: string;
  lat: number;
  lon: number;
  isPrimary?: boolean;
}

const HUBS: CityHub[] = [
  { name: 'Colombo / Gampaha', tag: 'Avenquo SL HQ', lat: 7.09, lon: 79.99, isPrimary: true },
  { name: 'New York', tag: 'Avenquo USA HQ', lat: 40.71, lon: -74.0, isPrimary: true },
  { name: 'London', tag: 'Design Cluster', lat: 51.5, lon: -0.12 },
  { name: 'Tokyo', tag: 'Robotics Sim Lab', lat: 35.68, lon: 139.76 },
  { name: 'Frankfurt', tag: 'Computational FEA', lat: 50.11, lon: 8.68 },
  { name: 'San Francisco', tag: 'Silicon Valley Cloud', lat: 37.77, lon: -122.42 },
  { name: 'Dubai', tag: 'Aero-Dynamics', lat: 25.2, lon: 55.27 },
  { name: 'Singapore', tag: 'High-Perf Computing', lat: 1.35, lon: 103.82 },
  { name: 'Sydney', tag: 'Fluid Dynamics', lat: -33.87, lon: 151.21 },
];

const ARCS: [number, number][] = [
  [0, 1], // Colombo <-> New York (Avenquo Global Backbone)
  [0, 2], // Colombo <-> London
  [0, 7], // Colombo <-> Singapore
  [0, 6], // Colombo <-> Dubai
  [1, 2], // New York <-> London
  [1, 5], // New York <-> San Francisco
  [2, 4], // London <-> Frankfurt
  [4, 6], // Frankfurt <-> Dubai
  [7, 3], // Singapore <-> Tokyo
  [3, 5], // Tokyo <-> San Francisco
  [7, 8], // Singapore <-> Sydney
];

function isLand(lat: number, lon: number): boolean {
  if (lat > 55 && lat < 72 && lon > -168 && lon < -130) return true; // Alaska
  if (lat > 48 && lat < 72 && lon > -130 && lon < -55) return true; // Canada
  if (lat >= 25 && lat <= 49 && lon >= -125 && lon <= -68) {
    if (lat < 30 && lon < -82 && lon > -98) return false;
    return true; // USA
  }
  if (lat >= 14 && lat < 33 && lon >= -117 && lon <= -86) return true; // Mexico
  if (lat >= 7 && lat < 18 && lon >= -90 && lon <= -77) return true; // Central America
  if (lat > 60 && lat < 83 && lon > -55 && lon < -18) return true; // Greenland
  if (lat >= 18 && lat <= 24 && lon >= -85 && lon <= -65) return true; // Caribbean

  if (lat >= -55 && lat <= 12 && lon >= -82 && lon <= -34) {
    if (lat > 0 && lon > -78 && lon < -50) return true;
    if (lat <= 0 && lat > -22 && lon > -76 && lon < -35) return true;
    if (lat <= -22 && lon > -73 && lon < -48) return true;
    return false;
  }

  if (lat >= 50 && lat <= 60 && lon >= -11 && lon <= 2) return true; // UK
  if (lat > 55 && lat < 71 && lon > 4 && lon < 32) return true; // Scandinavia
  if (lat >= 36 && lat <= 58 && lon >= -10 && lon <= 45) return true; // Europe

  if (lat >= -35 && lat <= 37 && lon >= -18 && lon <= 52) {
    if (lat > 18 && lon > -15 && lon < 35) return true;
    if (lat > 4 && lat <= 18 && lon > -16 && lon < 45) return true;
    if (lat > -12 && lat <= 4 && lon > 8 && lon < 42) return true;
    if (lat > -35 && lat <= -12 && lon > 12 && lon < 36) return true;
    if (lat >= -26 && lat <= -11 && lon >= 43 && lon <= 51) return true;
    return false;
  }

  if (lat >= 12 && lat <= 35 && lon >= 34 && lon <= 62) return true; // Middle East
  if (lat > 50 && lat <= 75 && lon >= 40 && lon <= 175) return true; // Russia
  if (lat >= 35 && lat <= 55 && lon >= 45 && lon <= 88) return true; // Central Asia
  if (lat >= 7 && lat <= 35 && lon >= 68 && lon <= 92) return true; // India
  if (lat >= 5.5 && lat <= 10.2 && lon >= 79.2 && lon <= 82.5) return true; // Sri Lanka
  if (lat >= 18 && lat <= 53 && lon >= 75 && lon <= 135) return true; // China
  if (lat >= 30 && lat <= 46 && lon >= 129 && lon <= 146) return true; // Japan
  if (lat >= 33 && lat <= 43 && lon >= 124 && lon <= 131) return true; // Korea
  if (lat >= 1 && lat <= 23 && lon >= 97 && lon <= 110) return true; // SE Asia
  if (lat >= -11 && lat <= 7 && lon >= 95 && lon <= 142) return true; // Indonesia
  if (lat >= 5 && lat <= 20 && lon >= 118 && lon <= 127) return true; // Philippines

  if (lat >= -39 && lat <= -10 && lon >= 112 && lon <= 154) return true; // Australia
  if (lat >= -47 && lat <= -34 && lon >= 165 && lon <= 179) return true; // New Zealand

  return false;
}

function generateWorldDots(): [number, number][] {
  const dots: [number, number][] = [];
  const latStep = 2.4;
  const lonStep = 2.8;

  for (let lat = -70; lat <= 78; lat += latStep) {
    const cosLat = Math.cos((lat * Math.PI) / 180);
    if (cosLat <= 0.05) continue;
    const adjustedLonStep = lonStep / cosLat;

    for (let lon = -180; lon < 180; lon += adjustedLonStep) {
      if (isLand(lat, lon)) {
        dots.push([lat, lon]);
      }
    }
  }

  const addDenseRegion = (minLat: number, maxLat: number, minLon: number, maxLon: number) => {
    for (let lat = minLat; lat <= maxLat; lat += 0.8) {
      for (let lon = minLon; lon <= maxLon; lon += 0.8) {
        dots.push([lat, lon]);
      }
    }
  };
  addDenseRegion(6.0, 9.8, 79.6, 81.9); // Sri Lanka
  addDenseRegion(39.8, 41.5, -74.8, -73.2); // New York

  return dots;
}

export default function RotatingGlobe() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  const isDragging = useRef(false);
  const lastMouseX = useRef(0);
  const dragVelocity = useRef(0);
  const rotationAngle = useRef(1.4);
  const animFrameId = useRef<number>(0);

  const worldDotsRef = useRef<[number, number][]>([]);

  useEffect(() => {
    worldDotsRef.current = generateWorldDots();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let globeRadius = 0;
    let centerX = 0;
    let centerY = 0;

    const TILT = 0.35; // ~20 degrees
    const sinTilt = Math.sin(TILT);
    const cosTilt = Math.cos(TILT);

    const handleResize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.scale(dpr, dpr);

      centerX = width / 2;
      globeRadius = Math.min(width * 0.45, height * 0.72);
      centerY = height * 0.65;
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    let pulseTime = 0;

    const render = () => {
      pulseTime += 0.025;

      if (!isDragging.current) {
        dragVelocity.current *= 0.95;
        const autoSpeed = isHovered ? 0.0018 : 0.0032;
        rotationAngle.current += autoSpeed + dragVelocity.current;
      }

      ctx.clearRect(0, 0, width, height);

      const rot = rotationAngle.current;
      const R = globeRadius;

      // 1. Atmosphere Radial Horizon Aura (Cyan & Violet Gradient)
      const auraGrad = ctx.createRadialGradient(
        centerX,
        centerY - R * 0.1,
        R * 0.7,
        centerX,
        centerY,
        R * 1.35
      );
      auraGrad.addColorStop(0, 'rgba(56, 189, 248, 0.25)');
      auraGrad.addColorStop(0.35, 'rgba(168, 85, 247, 0.15)');
      auraGrad.addColorStop(0.7, 'rgba(56, 189, 248, 0.04)');
      auraGrad.addColorStop(1, 'rgba(8, 20, 44, 0)');

      ctx.fillStyle = auraGrad;
      ctx.beginPath();
      ctx.arc(centerX, centerY, R * 1.35, 0, Math.PI * 2);
      ctx.fill();

      // 2. Base Sphere Silhouette with Deep Celestial Blue
      const sphereGrad = ctx.createRadialGradient(
        centerX - R * 0.2,
        centerY - R * 0.3,
        R * 0.1,
        centerX,
        centerY,
        R
      );
      sphereGrad.addColorStop(0, '#102B55');
      sphereGrad.addColorStop(0.65, '#0C2046');
      sphereGrad.addColorStop(1, '#07142A');

      ctx.fillStyle = sphereGrad;
      ctx.beginPath();
      ctx.arc(centerX, centerY, R, 0, Math.PI * 2);
      ctx.fill();

      // 3. Subtle Coordinate Wireframe Rings
      ctx.save();
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.15)';
      ctx.lineWidth = 1;

      const meridianAngles = [0, 45, 90, 135, 180, 225, 270, 315];
      for (const mDeg of meridianAngles) {
        const mRad = ((mDeg * Math.PI) / 180) + rot;
        const cosM = Math.cos(mRad);
        ctx.beginPath();
        ctx.ellipse(centerX, centerY, Math.abs(R * cosM), R, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      const latitudes = [-45, -20, 0, 20, 45, 65];
      for (const lat of latitudes) {
        const latRad = (lat * Math.PI) / 180;
        const latY = -R * Math.sin(latRad);
        const latR = R * Math.cos(latRad);
        const yTilted = latY * cosTilt;
        const ellipseHeight = latR * sinTilt;

        ctx.beginPath();
        ctx.ellipse(centerX, centerY + yTilted, latR, Math.max(1, Math.abs(ellipseHeight)), 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();

      // 4. Project 3D Spherical Function
      const project = (latDeg: number, lonDeg: number, altitude = 0) => {
        const latRad = (latDeg * Math.PI) / 180;
        const lonRad = (lonDeg * Math.PI) / 180 + rot;

        const effectiveR = R * (1 + altitude);
        const x3d = effectiveR * Math.cos(latRad) * Math.sin(lonRad);
        const y3d = -effectiveR * Math.sin(latRad);
        const z3d = effectiveR * Math.cos(latRad) * Math.cos(lonRad);

        const yTilted = y3d * cosTilt - z3d * sinTilt;
        const zTilted = y3d * sinTilt + z3d * cosTilt;

        return {
          x: centerX + x3d,
          y: centerY + yTilted,
          z: zTilted,
          visible: zTilted > -R * 0.15,
          frontFactor: (zTilted + R * 0.15) / (R * 1.15),
        };
      };

      // 5. Render Dotted World Continents (Cyan to Violet Particle Grid)
      const dots = worldDotsRef.current;
      const numDots = dots.length;

      for (let i = 0; i < numDots; i++) {
        const [lat, lon] = dots[i];
        const p = project(lat, lon);

        if (!p.visible) continue;

        const alpha = Math.max(0.08, Math.min(1, Math.pow(p.frontFactor, 1.3)));
        const dotSize = p.frontFactor > 0.6 ? 2.1 : p.frontFactor > 0.3 ? 1.6 : 1.2;

        ctx.fillStyle = `rgba(56, 189, 248, ${alpha.toFixed(3)})`;
        ctx.fillRect(p.x - dotSize / 2, p.y - dotSize / 2, dotSize, dotSize);
      }

      // 6. Great Circle Arcs (Glowing Violet to Cyan Trails)
      ctx.save();
      for (let a = 0; a < ARCS.length; a++) {
        const [fromIdx, toIdx] = ARCS[a];
        const h1 = HUBS[fromIdx];
        const h2 = HUBS[toIdx];

        const p1 = project(h1.lat, h1.lon);
        const p2 = project(h2.lat, h2.lon);

        if (p1.z > -R * 0.3 || p2.z > -R * 0.3) {
          const midLat = (h1.lat + h2.lat) / 2;
          const midLon = (h1.lon + h2.lon) / 2;
          const pMid = project(midLat, midLon, 0.24);

          const arcVisibility = Math.max(0.1, (p1.frontFactor + p2.frontFactor + pMid.frontFactor) / 3);

          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.quadraticCurveTo(pMid.x, pMid.y, p2.x, p2.y);
          ctx.strokeStyle = `rgba(168, 85, 247, ${(0.55 * arcVisibility).toFixed(3)})`;
          ctx.lineWidth = 1.5;
          ctx.stroke();

          // Traveling Laser Pulse along the Arc
          const t = (pulseTime * 0.5 + a * 0.18) % 1;
          const qx = (1 - t) * (1 - t) * p1.x + 2 * (1 - t) * t * pMid.x + t * t * p2.x;
          const qy = (1 - t) * (1 - t) * p1.y + 2 * (1 - t) * t * pMid.y + t * t * p2.y;

          if (arcVisibility > 0.25) {
            ctx.fillStyle = '#FFFFFF';
            ctx.shadowColor = '#38BDF8';
            ctx.shadowBlur = 10;
            ctx.beginPath();
            ctx.arc(qx, qy, 2.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
          }
        }
      }
      ctx.restore();

      // 7. Render City Telemetry Hubs & Pulses
      for (let h = 0; h < HUBS.length; h++) {
        const hub = HUBS[h];
        const p = project(hub.lat, hub.lon);

        if (p.visible && p.frontFactor > 0.25) {
          const isPrime = hub.isPrimary;

          const pulsePhase = (pulseTime * 1.5 + h * 0.4) % 1;
          const ringRadius = 4 + pulsePhase * 14;
          const ringAlpha = (1 - pulsePhase) * 0.7;

          ctx.strokeStyle = `rgba(56, 189, 248, ${ringAlpha.toFixed(2)})`;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(p.x, p.y, ringRadius, 0, Math.PI * 2);
          ctx.stroke();

          ctx.fillStyle = '#FFFFFF';
          ctx.shadowColor = '#38BDF8';
          ctx.shadowBlur = 10;
          ctx.beginPath();
          ctx.arc(p.x, p.y, isPrime ? 3.5 : 2.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;

          if (isPrime && p.frontFactor > 0.4) {
            ctx.font = '600 10px Inter, monospace';
            const label = hub.tag;
            const textWidth = ctx.measureText(label).width;

            ctx.fillStyle = 'rgba(10, 25, 56, 0.9)';
            ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
            ctx.lineWidth = 1;
            const tagX = p.x + 8;
            const tagY = p.y - 12;

            ctx.beginPath();
            ctx.roundRect(tagX, tagY - 10, textWidth + 12, 16, 4);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = '#38BDF8';
            ctx.fillText(label, tagX + 6, tagY + 2);
          }
        }
      }

      // 8. Outer Radiant Horizon Arc (Electric Cyan & Violet Halo)
      ctx.save();
      ctx.beginPath();
      ctx.arc(centerX, centerY, R, Math.PI * 0.95, Math.PI * 2.05, false);
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 2.5;
      ctx.shadowColor = '#38BDF8';
      ctx.shadowBlur = 18;
      ctx.stroke();
      ctx.restore();

      animFrameId.current = requestAnimationFrame(render);
    };

    render();

    const onMouseDown = (e: MouseEvent) => {
      isDragging.current = true;
      lastMouseX.current = e.clientX;
      dragVelocity.current = 0;
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging.current) return;
      const deltaX = e.clientX - lastMouseX.current;
      lastMouseX.current = e.clientX;
      const sensitivity = 0.005;
      rotationAngle.current += deltaX * sensitivity;
      dragVelocity.current = deltaX * sensitivity * 0.8;
    };

    const onMouseUp = () => {
      isDragging.current = false;
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        isDragging.current = true;
        lastMouseX.current = e.touches[0].clientX;
        dragVelocity.current = 0;
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!isDragging.current || e.touches.length !== 1) return;
      const deltaX = e.touches[0].clientX - lastMouseX.current;
      lastMouseX.current = e.touches[0].clientX;
      const sensitivity = 0.006;
      rotationAngle.current += deltaX * sensitivity;
      dragVelocity.current = deltaX * sensitivity * 0.8;
    };

    const onTouchEnd = () => {
      isDragging.current = false;
    };

    const cv = canvas;
    cv.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    cv.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd);

    return () => {
      cancelAnimationFrame(animFrameId.current);
      window.removeEventListener('resize', handleResize);
      cv.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      cv.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [isHovered]);

  return (
    <div
      className="relative aspect-[16/10] sm:aspect-[16/9] w-full max-w-5xl mx-auto overflow-hidden rounded-3xl select-none cursor-grab active:cursor-grabbing"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <canvas
        ref={canvasRef}
        className="h-full w-full block"
        style={{ touchAction: 'pan-y' }}
        aria-label="Interactive 3D rotating world globe with engineering data hubs"
      />

      <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-white/20 bg-[#0A1938]/85 px-3 py-1 text-[10px] font-mono text-cyan-300 backdrop-blur-md shadow-md">
        <span>⟳ Interactive 3D World · Drag to rotate global simulation nodes</span>
      </div>
    </div>
  );
}
