/**
 * NIMI Interactive Physics Engine & 3D Core Renderer
 * Recreated 1:1 locally based on Framer specifications
 */

(function () {
    // Configuration Parameters
    const CORE_SIZE = 100;
    const NUM_LEGS = 8;
    const SEGMENTS_PER_LEG = 5;
    const ACCENT_COLOR = '#00E5FF';
    const SECONDARY_COLOR = '#7B61FF';
    const NUM_STARS = 60;

    // DOM Elements
    const container = document.getElementById('nimi-container');
    const starfield = document.getElementById('starfield');
    const creatureWrapper = document.getElementById('creature-wrapper');
    const coreContainer = document.getElementById('core-container');
    const eyesContainer = document.getElementById('eyes-container');
    const instructionBanner = document.getElementById('instruction-banner');

    // State Variables
    let mousePos = { x: 0, y: 0 };
    let targetMousePos = { x: 0, y: 0 };
    let isStrikingLegIndex = null;
    let idleTimer = null;
    let isHovering = false;

    // Build Starfield
    function createStarfield() {
        if (!starfield) return;
        const fragment = document.createDocumentFragment();
        for (let i = 0; i < NUM_STARS; i++) {
            const star = document.createElement('div');
            star.className = 'star';
            const x = Math.random() * 100;
            const y = Math.random() * 100;
            const size = Math.random() * 2 + 0.6;
            const duration = 2 + Math.random() * 4;

            star.style.left = `${x}%`;
            star.style.top = `${y}%`;
            star.style.width = `${size}px`;
            star.style.height = `${size}px`;
            star.style.setProperty('--duration', `${duration}s`);
            fragment.appendChild(star);
        }
        starfield.appendChild(fragment);
    }

    // Tentacle Segment System
    const tentacleSegments = [];

    function initTentacles() {
        for (let legIdx = 0; legIdx < NUM_LEGS; legIdx++) {
            const legAngle = (legIdx / NUM_LEGS) * Math.PI * 2;
            for (let segIdx = 1; segIdx <= SEGMENTS_PER_LEG; segIdx++) {
                const segSize = Math.max(6, CORE_SIZE / 3 - segIdx * 5);
                const baseDist = CORE_SIZE / 2 + segIdx * 30;
                const baseX = Math.cos(legAngle) * baseDist;
                const baseY = Math.sin(legAngle) * baseDist;

                const elem = document.createElement('div');
                elem.className = 'tentacle-segment';
                elem.style.width = `${segSize}px`;
                elem.style.height = `${segSize}px`;
                elem.style.marginLeft = `-${segSize / 2}px`;
                elem.style.marginTop = `-${segSize / 2}px`;
                elem.style.zIndex = 10 - segIdx;
                elem.style.setProperty('--pulse-duration', `${2 + segIdx * 0.3}s`);

                creatureWrapper.appendChild(elem);

                tentacleSegments.push({
                    elem: elem,
                    legIndex: legIdx,
                    segmentIndex: segIdx,
                    legAngle: legAngle,
                    size: segSize,
                    baseX: baseX,
                    baseY: baseY,
                    currentX: baseX,
                    currentY: baseY,
                    vx: 0,
                    vy: 0,
                    stiffness: Math.max(40, 160 - segIdx * 15),
                    damping: 15 + segIdx * 2,
                    mass: 0.5 + segIdx * 0.1
                });
            }
        }
    }

    // Calculate mouse angle & nearest leg for striking state
    function findClosestLeg(targetX, targetY) {
        let angle = Math.atan2(targetY, targetX);
        if (angle < 0) angle += Math.PI * 2;

        let closestLeg = 0;
        let minDiff = Infinity;

        for (let i = 0; i < NUM_LEGS; i++) {
            const legAngle = (i / NUM_LEGS) * Math.PI * 2;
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
    }

    // Mouse Movement Handlers
    function onMouseMove(e) {
        isHovering = true;
        const rect = container.getBoundingClientRect();
        targetMousePos.x = e.clientX - rect.left - rect.width / 2;
        targetMousePos.y = e.clientY - rect.top - rect.height / 2;

        // Reset striking and fade out banner during motion
        if (isStrikingLegIndex !== null) {
            isStrikingLegIndex = null;
        }
        if (instructionBanner) {
            instructionBanner.classList.add('fade-out');
        }

        clearTimeout(idleTimer);
        // After 300ms of no cursor movement, trigger interaction
        idleTimer = setTimeout(() => {
            if (isHovering) {
                isStrikingLegIndex = findClosestLeg(targetMousePos.x, targetMousePos.y);
                if (instructionBanner) {
                    instructionBanner.classList.remove('fade-out');
                }
            }
        }, 300);
    }

    function onMouseLeave() {
        isHovering = false;
        targetMousePos.x = 0;
        targetMousePos.y = 0;
        isStrikingLegIndex = null;
        clearTimeout(idleTimer);
        if (instructionBanner) {
            instructionBanner.classList.remove('fade-out');
        }
    }

    // Touch Support
    function onTouchMove(e) {
        if (e.touches.length > 0) {
            const touch = e.touches[0];
            onMouseMove({ clientX: touch.clientX, clientY: touch.clientY });
        }
    }

    // Main Physics & Render Loop
    let lastTime = performance.now();

    function animate(now) {
        const dt = Math.min((now - lastTime) / 1000, 0.032);
        lastTime = now;

        // Smoothly interpolate current mousePos toward targetMousePos
        mousePos.x += (targetMousePos.x - mousePos.x) * 0.1;
        mousePos.y += (targetMousePos.y - mousePos.y) * 0.1;

        // 1. Update Core 3D Tilt & Eye offsets
        const rotateX = (mousePos.y / 300) * -45;
        const rotateY = (mousePos.x / 300) * 45;
        const eyeX = (mousePos.x / 300) * 18;
        const eyeY = (mousePos.y / 300) * 18;

        if (coreContainer) {
            coreContainer.style.transform = `translate(-50%, -50%) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        }
        if (eyesContainer) {
            eyesContainer.style.transform = `translate3d(${eyeX}px, ${eyeY}px, 30px)`;
        }

        // 2. Update Tentacle Segments with Spring Physics
        tentacleSegments.forEach(seg => {
            let targetX, targetY;

            if (isStrikingLegIndex === seg.legIndex) {
                // Striking interaction target
                const alpha = seg.segmentIndex / SEGMENTS_PER_LEG;
                const distSq = mousePos.x * mousePos.x + mousePos.y * mousePos.y;
                const dist = Math.sqrt(distSq) || 1;
                const normX = mousePos.x / dist;
                const normY = mousePos.y / dist;
                const perpX = -normY;
                const perpY = normX;
                const wave = Math.sin(alpha * Math.PI) * 50;
                const side = (seg.legIndex % 2 === 0) ? 1 : -1;

                targetX = mousePos.x * alpha + perpX * wave * side;
                targetY = mousePos.y * alpha + perpY * wave * side;
            } else {
                // Rest position target
                targetX = Math.cos(seg.legAngle) * (CORE_SIZE / 2 + seg.segmentIndex * 30);
                targetY = Math.sin(seg.legAngle) * (CORE_SIZE / 2 + seg.segmentIndex * 30);
            }

            // Spring Force Equations: F = -k * dx - c * v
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

            // Render Segment Position
            seg.elem.style.transform = `translate3d(${seg.currentX}px, ${seg.currentY}px, 0px)`;
        });

        requestAnimationFrame(animate);
    }

    // Event Listeners
    container.addEventListener('mousemove', onMouseMove);
    container.addEventListener('mouseleave', onMouseLeave);
    container.addEventListener('touchstart', onTouchMove, { passive: true });
    container.addEventListener('touchmove', onTouchMove, { passive: true });
    container.addEventListener('touchend', onMouseLeave);

    // Initialize
    createStarfield();
    initTentacles();
    requestAnimationFrame(animate);
})();
