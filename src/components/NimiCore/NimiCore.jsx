import React, { useEffect, useRef, useMemo } from 'react';
import './NimiCore.css';

export const NimiCore = ({
  coreSize = 110,
  numLegs = 8,
  segmentsPerLeg = 5,
  accentColor = '#00E5FF',
  secondaryColor = '#9E7AFF',
  interactive = true,
  scale = 1,
}) => {
  const rootRef = useRef(null);
  const coreRef = useRef(null);
  const eyesRef = useRef(null);
  const segRefs = useRef({});

  // Mouse & physics tracking refs
  const mousePos = useRef({ x: 0, y: 0 });
  const isHovering = useRef(false);
  const isStrikingLegIndex = useRef(null);
  const idleTimer = useRef(null);
  const animFrameId = useRef(null);

  // Exact segment size progression matching Framer reference image:
  // Segment 1 (inner): 10px
  // Segment 2: 18px
  // Segment 3 (middle peak): 28px
  // Segment 4: 18px
  // Segment 5 (outer tip): 9px
  const SEGMENT_SIZES = [10, 18, 28, 18, 9];
  const SEGMENT_DISTANCES = [60, 92, 128, 164, 198];

  // Static segment metadata
  const segmentList = useMemo(() => {
    const list = [];
    for (let legIdx = 0; legIdx < numLegs; legIdx++) {
      const legAngle = (legIdx / numLegs) * Math.PI * 2;
      for (let segIdx = 1; segIdx <= segmentsPerLeg; segIdx++) {
        const size = SEGMENT_SIZES[segIdx - 1] || 14;
        const dist = SEGMENT_DISTANCES[segIdx - 1] || (55 + segIdx * 30);
        const restX = Math.cos(legAngle) * dist;
        const restY = Math.sin(legAngle) * dist;
        const id = `seg-${legIdx}-${segIdx}`;

        list.push({
          id,
          legIndex: legIdx,
          segmentIndex: segIdx,
          size,
          dist,
          legAngle,
          restX,
          restY,
        });
      }
    }
    return list;
  }, [numLegs, segmentsPerLeg]);

  // Mutable physics state
  const segmentsPhysics = useRef([]);
  useEffect(() => {
    segmentsPhysics.current = segmentList.map((s) => ({
      ...s,
      currentX: s.restX,
      currentY: s.restY,
      vx: 0,
      vy: 0,
      stiffness: Math.max(40, 160 - s.segmentIndex * 15),
      damping: 14 + s.segmentIndex * 2,
      mass: 0.4 + s.segmentIndex * 0.1,
    }));
  }, [segmentList]);

  // Find closest tentacle angle to mouse
  const findClosestLeg = (mx, my) => {
    let angle = Math.atan2(my, mx);
    if (angle < 0) angle += Math.PI * 2;

    let closestLeg = 0;
    let minDiff = Infinity;

    for (let i = 0; i < numLegs; i++) {
      const legAngle = (i / numLegs) * Math.PI * 2;
      const diff = Math.min(
        Math.abs(legAngle - angle),
        Math.abs(legAngle - (angle - Math.PI * 2)),
        Math.abs(legAngle - (angle + Math.PI * 2))
      );
      if (diff < minDiff) {
        minDiff = diff;
        closestLeg = i;
      }
    }
    return closestLeg;
  };

  // Mouse & touch handling
  useEffect(() => {
    if (!interactive) return;

    const handleMouseMove = (e) => {
      if (e.clientX === 0 && e.clientY === 0) return;

      isHovering.current = true;
      if (rootRef.current) {
        const rect = rootRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        mousePos.current.x = e.clientX - centerX;
        mousePos.current.y = e.clientY - centerY;
      }

      isStrikingLegIndex.current = null;
      clearTimeout(idleTimer.current);

      idleTimer.current = setTimeout(() => {
        if (
          isHovering.current &&
          (mousePos.current.x !== 0 || mousePos.current.y !== 0)
        ) {
          isStrikingLegIndex.current = findClosestLeg(
            mousePos.current.x,
            mousePos.current.y
          );
        }
      }, 300);
    };

    const handleMouseLeave = () => {
      isHovering.current = false;
      mousePos.current = { x: 0, y: 0 };
      isStrikingLegIndex.current = null;
      clearTimeout(idleTimer.current);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      clearTimeout(idleTimer.current);
    };
  }, [interactive, numLegs]);

  // Spring physics & 3D loop
  useEffect(() => {
    let lastTime = performance.now();

    const animate = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.032);
      lastTime = now;

      const mx = mousePos.current.x;
      const my = mousePos.current.y;

      // Core 3D Tilt & Eyes Translation
      const rotateX = (my / 300) * -35;
      const rotateY = (mx / 300) * 35;
      const eyeX = (mx / 300) * 14;
      const eyeY = (my / 300) * 14;

      if (coreRef.current) {
        coreRef.current.style.transform = `translate(-50%, -50%) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      }
      if (eyesRef.current) {
        eyesRef.current.style.transform = `translate3d(${eyeX}px, ${eyeY}px, 25px)`;
      }

      // Tentacle Segments Spring Physics
      const segments = segmentsPhysics.current;
      for (let i = 0; i < segments.length; i++) {
        const seg = segments[i];
        let targetX = seg.restX;
        let targetY = seg.restY;

        if (isStrikingLegIndex.current === seg.legIndex) {
          const alpha = seg.segmentIndex / segmentsPerLeg;
          const dist = Math.sqrt(mx * mx + my * my) || 1;
          const perpX = -my / dist;
          const perpY = mx / dist;
          const wave = Math.sin(alpha * Math.PI) * 55;
          const side = seg.legIndex % 2 === 0 ? 1 : -1;

          targetX = mx * alpha + perpX * wave * side;
          targetY = my * alpha + perpY * wave * side;
        }

        const springForceX = (targetX - seg.currentX) * seg.stiffness;
        const springForceY = (targetY - seg.currentY) * seg.stiffness;
        const dampingForceX = seg.vx * seg.damping;
        const dampingForceY = seg.vy * seg.damping;

        const ax = (springForceX - dampingForceX) / seg.mass;
        const ay = (springForceY - dampingForceY) / seg.mass;

        seg.vx += ax * dt;
        seg.vy += ay * dt;

        seg.currentX += seg.vx * dt;
        seg.currentY += seg.vy * dt;

        const wrapperNode = segRefs.current[seg.id];
        if (wrapperNode) {
          wrapperNode.style.transform = `translate3d(${seg.currentX}px, ${seg.currentY}px, 0px)`;
        }
      }

      animFrameId.current = requestAnimationFrame(animate);
    };

    animFrameId.current = requestAnimationFrame(animate);

    return () => {
      if (animFrameId.current) {
        cancelAnimationFrame(animFrameId.current);
      }
    };
  }, [segmentsPerLeg]);

  return (
    <div
      ref={rootRef}
      className="nimi-core-root"
      style={{ transform: `scale(${scale})` }}
    >
      {/* Tentacle Segments Layer */}
      <div className="creature-wrapper">
        {segmentList.map((seg) => (
          <div
            key={seg.id}
            ref={(el) => (segRefs.current[seg.id] = el)}
            className="tentacle-segment-wrapper"
            style={{
              transform: `translate3d(${seg.restX}px, ${seg.restY}px, 0px)`,
              zIndex: 10 - seg.segmentIndex,
            }}
          >
            <div
              className="tentacle-segment-inner"
              style={{
                width: `${seg.size}px`,
                height: `${seg.size}px`,
                marginLeft: `-${seg.size / 2}px`,
                marginTop: `-${seg.size / 2}px`,
                animationDelay: `${seg.segmentIndex * 0.15}s`,
              }}
            />
          </div>
        ))}
      </div>

      {/* 3D Core Container (Dead-Centered at top: 50%, left: 50%) */}
      <div
        ref={coreRef}
        className="core-container"
        style={{
          width: `${coreSize}px`,
          height: `${coreSize}px`,
        }}
      >
        {/* Outer Transparent Glass Sphere Shell */}
        <div className="glass-outer-shell" />

        {/* Inner Cyan Glowing Orb */}
        <div className="inner-cyan-orb">
          <div className="cyan-aura-glow" />
        </div>

        {/* 3 Thin White Orbital Glass Rings */}
        <div className="orbital-ring ring-0" />
        <div className="orbital-ring ring-1" />
        <div className="orbital-ring ring-2" />

        {/* Dual Eyes */}
        <div ref={eyesRef} className="eyes-container">
          <div className="eye" />
          <div className="eye" />
        </div>
      </div>
    </div>
  );
};

export default NimiCore;
