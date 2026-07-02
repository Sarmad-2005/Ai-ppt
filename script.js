/* ============================================
   AI PRESENTATION — IMMERSIVE 3D ENGINE
   Three.js 3D Scene + GSAP ScrollTrigger
   Fluid Scroll Animations + Parallax
   ============================================ */

// =============================================
// 1. THREE.JS 3D BACKGROUND SCENE
// =============================================
(function initThreeScene() {
  const canvas = document.getElementById('three-canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 30;

  // --- Lighting ---
  const ambientLight = new THREE.AmbientLight(0x222244, 0.5);
  scene.add(ambientLight);

  const pointLight1 = new THREE.PointLight(0x00e5ff, 2, 100);
  pointLight1.position.set(20, 15, 20);
  scene.add(pointLight1);

  const pointLight2 = new THREE.PointLight(0xb388ff, 2, 100);
  pointLight2.position.set(-20, -10, 15);
  scene.add(pointLight2);

  const pointLight3 = new THREE.PointLight(0xff4081, 1.5, 100);
  pointLight3.position.set(0, 20, -10);
  scene.add(pointLight3);

  // --- Materials ---
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x00e5ff,
    emissive: 0x0088ff,
    emissiveIntensity: 0.9,
    metalness: 0.2,
    roughness: 0.1,
    transparent: true,
    opacity: 0.55,
    transmission: 0.4,
    thickness: 2,
    clearcoat: 1,
    clearcoatRoughness: 0.1,
    side: THREE.DoubleSide,
  });

  const wireMat = new THREE.MeshBasicMaterial({
    color: 0x00e5ff,
    wireframe: true,
    transparent: true,
    opacity: 0.6,
  });

  const wireMatPurple = new THREE.MeshBasicMaterial({
    color: 0xb388ff,
    wireframe: true,
    transparent: true,
    opacity: 0.5,
  });

  const glowMat = new THREE.MeshPhysicalMaterial({
    color: 0xb388ff,
    emissive: 0x7700ff,
    emissiveIntensity: 0.9,
    metalness: 0.2,
    roughness: 0.1,
    transparent: true,
    opacity: 0.5,
    transmission: 0.4,
    thickness: 1.5,
    clearcoat: 1,
    side: THREE.DoubleSide,
  });

  const pinkGlowMat = new THREE.MeshPhysicalMaterial({
    color: 0xff4081,
    emissive: 0xff0044,
    emissiveIntensity: 0.9,
    metalness: 0.2,
    roughness: 0.1,
    transparent: true,
    opacity: 0.45,
    transmission: 0.4,
    thickness: 1.5,
    clearcoat: 1,
    side: THREE.DoubleSide,
  });

  // --- 3D Objects ---
  const objects = [];

  // Large Icosahedron (center brain-like)
  const icoGeo = new THREE.IcosahedronGeometry(5, 1);
  const ico = new THREE.Mesh(icoGeo, glassMat);
  ico.position.set(12, 0, -5);
  scene.add(ico);
  objects.push({ mesh: ico, rotSpeed: { x: 0.003, y: 0.005, z: 0.002 }, floatSpeed: 0.8, floatAmp: 2 });

  // Wireframe Icosahedron (outer shell)
  const icoWire = new THREE.Mesh(new THREE.IcosahedronGeometry(6.5, 1), wireMat);
  icoWire.position.copy(ico.position);
  scene.add(icoWire);
  objects.push({ mesh: icoWire, rotSpeed: { x: -0.002, y: -0.003, z: 0.001 }, floatSpeed: 0.8, floatAmp: 2 });

  // Torus (ring)
  const torusGeo = new THREE.TorusGeometry(4, 0.3, 16, 100);
  const torus = new THREE.Mesh(torusGeo, glowMat);
  torus.position.set(-14, 8, -8);
  torus.rotation.x = Math.PI / 3;
  scene.add(torus);
  objects.push({ mesh: torus, rotSpeed: { x: 0.004, y: 0.006, z: 0 }, floatSpeed: 1.2, floatAmp: 3 });

  // Torus Knot
  const tkGeo = new THREE.TorusKnotGeometry(3, 0.5, 100, 16);
  const tk = new THREE.Mesh(tkGeo, pinkGlowMat);
  tk.position.set(-10, -12, -10);
  scene.add(tk);
  objects.push({ mesh: tk, rotSpeed: { x: 0.002, y: 0.004, z: 0.001 }, floatSpeed: 0.6, floatAmp: 2.5 });

  // Octahedron
  const octGeo = new THREE.OctahedronGeometry(3, 0);
  const oct = new THREE.Mesh(octGeo, glassMat.clone());
  oct.material.color = new THREE.Color(0xffd740);
  oct.material.opacity = 0.1;
  oct.position.set(16, -10, -6);
  scene.add(oct);
  objects.push({ mesh: oct, rotSpeed: { x: 0.005, y: 0.003, z: 0.004 }, floatSpeed: 1.0, floatAmp: 2 });

  // Wireframe Octahedron Shell
  const octWire = new THREE.Mesh(new THREE.OctahedronGeometry(4, 0), wireMatPurple);
  octWire.position.copy(oct.position);
  scene.add(octWire);
  objects.push({ mesh: octWire, rotSpeed: { x: -0.003, y: -0.002, z: -0.002 }, floatSpeed: 1.0, floatAmp: 2 });

  // Dodecahedron
  const dodGeo = new THREE.DodecahedronGeometry(2.5, 0);
  const dod = new THREE.Mesh(dodGeo, glowMat.clone());
  dod.material.color = new THREE.Color(0x69f0ae);
  dod.position.set(-18, -2, -12);
  scene.add(dod);
  objects.push({ mesh: dod, rotSpeed: { x: 0.004, y: 0.002, z: 0.005 }, floatSpeed: 0.9, floatAmp: 1.8 });

  // Small floating spheres (particles)
  const smallSpheres = [];
  const sSphGeo = new THREE.SphereGeometry(0.15, 8, 8);
  const colors = [0x00e5ff, 0xb388ff, 0xff4081, 0xffd740, 0x69f0ae];
  for (let i = 0; i < 60; i++) {
    const sMat = new THREE.MeshBasicMaterial({
      color: colors[Math.floor(Math.random() * colors.length)],
      transparent: true,
      opacity: 0.4 + Math.random() * 0.4,
    });
    const s = new THREE.Mesh(sSphGeo, sMat);
    s.position.set(
      (Math.random() - 0.5) * 60,
      (Math.random() - 0.5) * 40,
      (Math.random() - 0.5) * 30 - 10
    );
    scene.add(s);
    smallSpheres.push({
      mesh: s,
      vx: (Math.random() - 0.5) * 0.02,
      vy: (Math.random() - 0.5) * 0.02,
      vz: (Math.random() - 0.5) * 0.01,
      baseY: s.position.y,
      phase: Math.random() * Math.PI * 2,
    });
  }

  // --- Neural Network Lines ---
  const linesMat = new THREE.LineBasicMaterial({ color: 0x00e5ff, transparent: true, opacity: 0.04 });
  const linesGroup = new THREE.Group();
  for (let i = 0; i < 40; i++) {
    const points = [];
    const p1 = new THREE.Vector3((Math.random()-0.5)*50, (Math.random()-0.5)*30, (Math.random()-0.5)*20 - 10);
    const p2 = new THREE.Vector3((Math.random()-0.5)*50, (Math.random()-0.5)*30, (Math.random()-0.5)*20 - 10);
    points.push(p1, p2);
    const lineGeo = new THREE.BufferGeometry().setFromPoints(points);
    const line = new THREE.Line(lineGeo, linesMat);
    linesGroup.add(line);
  }
  scene.add(linesGroup);

  // --- Mouse Tracking ---
  let mouseX = 0, mouseY = 0;
  document.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  // --- Scroll-driven camera position ---
  let scrollProgress = 0;
  window.addEventListener('scroll', () => {
    const maxScroll = document.body.scrollHeight - window.innerHeight;
    scrollProgress = window.scrollY / maxScroll;
  });

  // --- Resize ---
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // --- Animate ---
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    // Rotate & float objects
    objects.forEach(o => {
      o.mesh.rotation.x += o.rotSpeed.x;
      o.mesh.rotation.y += o.rotSpeed.y;
      o.mesh.rotation.z += o.rotSpeed.z;
    });

    // Sync ico + wire
    icoWire.position.copy(ico.position);
    icoWire.position.y += Math.sin(t * 0.8) * 2;
    ico.position.y = Math.sin(t * 0.8) * 2;

    octWire.position.y = oct.position.y + Math.sin(t * 1.0) * 2;
    oct.position.y = -10 + Math.sin(t * 1.0) * 2;

    torus.position.y = 8 + Math.sin(t * 1.2) * 3;
    tk.position.y = -12 + Math.sin(t * 0.6) * 2.5;
    dod.position.y = -2 + Math.sin(t * 0.9) * 1.8;

    // Float small spheres
    smallSpheres.forEach(s => {
      s.mesh.position.x += s.vx;
      s.mesh.position.y = s.baseY + Math.sin(t + s.phase) * 1.5;
      s.mesh.position.z += s.vz;

      // Wrap around
      if (s.mesh.position.x > 30) s.mesh.position.x = -30;
      if (s.mesh.position.x < -30) s.mesh.position.x = 30;
      if (s.mesh.position.z > 10) s.mesh.position.z = -20;
      if (s.mesh.position.z < -20) s.mesh.position.z = 10;
    });

    // Camera follows scroll + mouse
    camera.position.x = mouseX * 3;
    camera.position.y = -mouseY * 2 - scrollProgress * 10;
    camera.position.z = 30 - scrollProgress * 15;
    camera.lookAt(0, -scrollProgress * 10, -10);

    // Rotate lines
    linesGroup.rotation.y = t * 0.02;
    linesGroup.rotation.x = t * 0.01;

    // Lights follow camera slightly
    pointLight1.position.x = 20 + Math.sin(t * 0.5) * 5;
    pointLight2.position.y = -10 + Math.cos(t * 0.7) * 5;
    pointLight3.position.z = -10 + Math.sin(t * 0.3) * 8;

    renderer.render(scene, camera);
  }

  animate();
})();


// =============================================
// 2. GSAP SCROLL ANIMATIONS
// =============================================
(function initScrollAnimations() {
  gsap.registerPlugin(ScrollTrigger);

  // --- Hero entrance ---
  const heroItems = document.querySelectorAll('.hero-section .anim-item');
  heroItems.forEach((el, i) => {
    gsap.fromTo(el,
      { opacity: 0, y: 60, scale: 0.95 },
      { opacity: 1, y: 0, scale: 1, duration: 1.2, delay: 0.3 + i * 0.2,
        ease: 'power3.out' }
    );
  });

  // --- Scroll-triggered sections ---
  // Generic anim-item (fade up)
  gsap.utils.toArray('.anim-item').forEach(el => {
    if (el.closest('.hero-section')) return; // skip hero, already animated
    gsap.fromTo(el,
      { opacity: 0, y: 60 },
      {
        opacity: 1, y: 0, duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          end: 'top 50%',
          toggleActions: 'play none none reverse',
        }
      }
    );
  });

  // anim-left (slide from left)
  gsap.utils.toArray('.anim-left').forEach(el => {
    gsap.fromTo(el,
      { opacity: 0, x: -80 },
      {
        opacity: 1, x: 0, duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          end: 'top 50%',
          toggleActions: 'play none none reverse',
        }
      }
    );
  });

  // anim-right (slide from right)
  gsap.utils.toArray('.anim-right').forEach(el => {
    gsap.fromTo(el,
      { opacity: 0, x: 80 },
      {
        opacity: 1, x: 0, duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          end: 'top 50%',
          toggleActions: 'play none none reverse',
        }
      }
    );
  });

  // anim-scale (scale in)
  gsap.utils.toArray('.anim-scale').forEach(el => {
    gsap.fromTo(el,
      { opacity: 0, scale: 0.7 },
      {
        opacity: 1, scale: 1, duration: 1,
        ease: 'back.out(1.4)',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          end: 'top 50%',
          toggleActions: 'play none none reverse',
        }
      }
    );
  });

  // --- Parallax on images ---
  gsap.utils.toArray('.showcase-3d').forEach(el => {
    gsap.fromTo(el,
      { y: 60, rotateY: -8, rotateX: 5 },
      {
        y: -30, rotateY: 0, rotateX: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        }
      }
    );
  });

  // --- Parallax on section bg images ---
  gsap.utils.toArray('.section-bg-img img').forEach(img => {
    gsap.fromTo(img,
      { yPercent: -10, scale: 1.15 },
      {
        yPercent: 10, scale: 1.05,
        ease: 'none',
        scrollTrigger: {
          trigger: img.parentElement,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        }
      }
    );
  });

  // --- Stagger bento cards ---
  const bentoCards = document.querySelectorAll('.bento-card');
  if (bentoCards.length) {
    gsap.fromTo(bentoCards,
      { opacity: 0, y: 50, scale: 0.9 },
      {
        opacity: 1, y: 0, scale: 1,
        duration: 0.7,
        stagger: 0.1,
        ease: 'back.out(1.2)',
        scrollTrigger: {
          trigger: '.bento-grid',
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        }
      }
    );
  }

  // --- Stagger sector cards ---
  const sectorCards = document.querySelectorAll('.sector-card');
  if (sectorCards.length) {
    gsap.fromTo(sectorCards,
      { opacity: 0, x: -30 },
      {
        opacity: 1, x: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.sectors-grid',
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        }
      }
    );
  }

  // --- Stagger myth rows ---
  const mythRows = document.querySelectorAll('.myth-row');
  if (mythRows.length) {
    gsap.fromTo(mythRows,
      { opacity: 0, x: -40 },
      {
        opacity: 1, x: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.myth-stack',
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        }
      }
    );
  }

  // --- Stagger tool tags ---
  const toolTags = document.querySelectorAll('.tool-tag');
  if (toolTags.length) {
    gsap.fromTo(toolTags,
      { opacity: 0, scale: 0.7, y: 20 },
      {
        opacity: 1, scale: 1, y: 0,
        duration: 0.5,
        stagger: 0.06,
        ease: 'back.out(1.5)',
        scrollTrigger: {
          trigger: '.tools-cloud',
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        }
      }
    );
  }

  // --- Stagger career cells ---
  const careerCells = document.querySelectorAll('.career-cell');
  if (careerCells.length) {
    gsap.fromTo(careerCells,
      { opacity: 0, y: 30, scale: 0.9 },
      {
        opacity: 1, y: 0, scale: 1,
        duration: 0.6,
        stagger: 0.08,
        ease: 'back.out(1.3)',
        scrollTrigger: {
          trigger: '.career-hex',
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        }
      }
    );
  }

  // --- Stagger formula pills ---
  const formulaPills = document.querySelectorAll('.formula-pill, .formula-sep');
  if (formulaPills.length) {
    gsap.fromTo(formulaPills,
      { opacity: 0, y: 30, scale: 0.8 },
      {
        opacity: 1, y: 0, scale: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: 'back.out(1.5)',
        scrollTrigger: {
          trigger: '.formula-row',
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        }
      }
    );
  }

  // --- Demo minis stagger ---
  const demoMinis = document.querySelectorAll('.demo-mini');
  if (demoMinis.length) {
    gsap.fromTo(demoMinis,
      { opacity: 0, y: 40, rotateX: 15 },
      {
        opacity: 1, y: 0, rotateX: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.demo-trio',
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        }
      }
    );
  }

  // --- App orbs float in ---
  const appOrbs = document.querySelectorAll('.app-orb');
  if (appOrbs.length) {
    gsap.fromTo(appOrbs,
      { opacity: 0, scale: 0 },
      {
        opacity: 1, scale: 1,
        duration: 0.6,
        stagger: 0.08,
        ease: 'back.out(2)',
        scrollTrigger: {
          trigger: '#appOrbit',
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        }
      }
    );
  }

  // --- Flow nodes stagger ---
  const flowNodes = document.querySelectorAll('.flow-node, .flow-connector');
  if (flowNodes.length) {
    gsap.fromTo(flowNodes,
      { opacity: 0, x: 30, scale: 0.8 },
      {
        opacity: 1, x: 0, scale: 1,
        duration: 0.5,
        stagger: 0.1,
        ease: 'back.out(1.3)',
        scrollTrigger: {
          trigger: flowNodes[0].parentElement,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        }
      }
    );
  }

  // --- Terminal cards perspective entrance ---
  gsap.utils.toArray('.terminal').forEach(el => {
    gsap.fromTo(el,
      { opacity: 0, rotateX: 15, y: 60, scale: 0.92 },
      {
        opacity: 1, rotateX: 0, y: 0, scale: 1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        }
      }
    );
  });

  // --- Quote zoom ---
  const quoteBlock = document.querySelector('.quote-block');
  if (quoteBlock) {
    gsap.fromTo(quoteBlock,
      { opacity: 0, scale: 0.6, rotateX: 20 },
      {
        opacity: 1, scale: 1, rotateX: 0,
        duration: 1.4,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: quoteBlock,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        }
      }
    );
  }

  // --- Def icons ---
  const defIcons = document.querySelectorAll('.def-icon');
  if (defIcons.length) {
    gsap.fromTo(defIcons,
      { opacity: 0, scale: 0, rotate: -30 },
      {
        opacity: 1, scale: 1, rotate: 0,
        duration: 0.7,
        stagger: 0.15,
        ease: 'back.out(2)',
        scrollTrigger: {
          trigger: defIcons[0].parentElement,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        }
      }
    );
  }

  // --- Smooth scroll-linked color tinting on body ---
  // Subtle gradient shift as you scroll down
  const sections = document.querySelectorAll('.section');
  sections.forEach((sec, i) => {
    const hue = (i * 20) % 360;
    gsap.to(sec, {
      scrollTrigger: {
        trigger: sec,
        start: 'top center',
        end: 'bottom center',
        scrub: true,
        onEnter: () => {
          document.querySelectorAll('.bg-orb-dynamic').forEach(o => {
            o.style.filter = `hue-rotate(${hue}deg) blur(100px)`;
          });
        }
      }
    });
  });

})();


// =============================================
// 3. SMOOTH SCROLL (Manual Lenis-like)
// =============================================
(function initSmoothScroll() {
  // Using CSS scroll-behavior + native for maximum compat
  document.documentElement.style.scrollBehavior = 'smooth';
})();


// =============================================
// 4. INTERACTIVE MOUSE PARALLAX ON CARDS
// =============================================
(function initCardTilt() {
  const tiltElements = document.querySelectorAll('.glass-card, .definition-block, .terminal, .activity-wrap, .challenge-card, .showcase-3d');

  document.addEventListener('mousemove', (e) => {
    const mx = e.clientX;
    const my = e.clientY;

    tiltElements.forEach(el => {
      const rect = el.getBoundingClientRect();
      // Only apply if element is roughly visible
      if (rect.top > window.innerHeight + 100 || rect.bottom < -100) return;

      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const rx = ((my - cy) / rect.height) * -4;
      const ry = ((mx - cx) / rect.width) * 4;

      el.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    });
  });

  // Reset on mouse leave
  document.addEventListener('mouseleave', () => {
    tiltElements.forEach(el => {
      el.style.transform = '';
    });
  });
})();


// =============================================
// 5. APP ORB FLOATING ANIMATION
// =============================================
(function initOrbFloat() {
  const orbs = document.querySelectorAll('.app-orb');
  orbs.forEach((orb, i) => {
    const angle = (i / orbs.length) * Math.PI * 2;
    const delay = i * 0.3;

    function floatOrb() {
      const t = performance.now() / 1000;
      const dx = Math.sin(t * 0.5 + angle) * 8;
      const dy = Math.cos(t * 0.7 + angle) * 6;
      orb.style.transform += ` translate(${dx}px, ${dy}px)`;
    }

    setInterval(floatOrb, 50);
  });
})();


// =============================================
// 6. REVEAL ANSWER
// =============================================
function revealAnswer(id) {
  const el = document.getElementById(id);
  if (el) {
    el.classList.add('show');
    // Hide button
    const btn = el.previousElementSibling;
    if (btn && btn.classList.contains('reveal-btn')) {
      gsap.to(btn, { opacity: 0, y: -20, duration: 0.4, onComplete: () => btn.style.display = 'none' });
    }
    gsap.fromTo(el, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.8, ease: 'back.out(2)' });
  }
}


// =============================================
// 7. DYNAMIC CURSOR GLOW
// =============================================
(function initCursorGlow() {
  const glow = document.createElement('div');
  glow.style.cssText = `
    position: fixed;
    width: 300px;
    height: 300px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(0,229,255,0.06) 0%, transparent 70%);
    pointer-events: none;
    z-index: 0;
    transform: translate(-50%, -50%);
    transition: opacity 0.3s;
  `;
  document.body.appendChild(glow);

  document.addEventListener('mousemove', (e) => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  });
})();
