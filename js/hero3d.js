/* Accueil : trois objets 3D (plume, curseur, pipette) qui tournent lentement */
const canvas = document.querySelector("[data-hero3d]");
const hero = canvas && canvas.closest(".hero");

const start = async () => {
  if (!canvas) return;
  let THREE, RoomEnvironment, RoundedBoxGeometry;
  try {
    THREE = await import("three");
    ({ RoomEnvironment } = await import("three/addons/environments/RoomEnvironment.js"));
    ({ RoundedBoxGeometry } = await import("three/addons/geometries/RoundedBoxGeometry.js"));
  } catch (e) {
    return; // les petites formes CSS restent affichées
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
  } catch (e) {
    return;
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  // studio coloré (rose, bleu, cyan, pêche) pour les reflets chromés et irisés
  const studio = new THREE.Scene();
  {
    const geo = new THREE.SphereGeometry(10, 64, 32);
    const pos = geo.attributes.position, col = [];
    const c = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i) / 10, y = pos.getY(i) / 10, z = pos.getZ(i) / 10;
      const a = Math.atan2(z, x) / (Math.PI * 2) + 0.5;
      c.setHSL((0.55 + a * 0.45 + y * 0.08) % 1, 0.85, 0.62 + y * 0.18);
      col.push(c.r, c.g, c.b);
    }
    geo.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
    studio.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
    const box = (w, h, x, y, z, k) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(k, k, k), side: THREE.DoubleSide }));
      m.position.set(x, y, z);
      m.lookAt(0, 0, 0);
      studio.add(m);
    };
    box(6, 3, -4, 6, 5, 4);
    box(3, 6, 7, 1, 3, 3);
    box(8, 1.2, 0, -5, 6, 2);
  }
  const vivid = pmrem.fromScene(studio, 0.03).texture;
  scene.environment = vivid;

  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);
  camera.position.set(0, 0, 11);

  scene.add(new THREE.HemisphereLight(0xffffff, 0xd9c8ff, 0.35));
  const key = new THREE.DirectionalLight(0xffffff, 1.2);
  key.position.set(-3, 5, 6);
  scene.add(key);
  const pink = new THREE.PointLight(0xff4fb4, 28, 30);
  pink.position.set(4, 1, 4);
  scene.add(pink);
  const blue = new THREE.PointLight(0x4f7bff, 24, 30);
  blue.position.set(-4, -2, 4);
  scene.add(blue);

  /* ---------------------------------------------------------- matières */
  const chrome = new THREE.MeshPhysicalMaterial({ color: 0xe4ebf7, metalness: 1, roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.06, envMap: room, envMapIntensity: 1.7 });
  const blueMat = new THREE.MeshPhysicalMaterial({ color: 0x2f86d8, metalness: 0.2, roughness: 0.25, clearcoat: 1 });
  const purple = new THREE.MeshPhysicalMaterial({ color: 0x9d6ee0, roughness: 0.42, clearcoat: 0.6, clearcoatRoughness: 0.3 });
  const lilac = new THREE.MeshPhysicalMaterial({ color: 0xcdaaf6, roughness: 0.35, clearcoat: 0.8, clearcoatRoughness: 0.2 });
  const iris = new THREE.MeshPhysicalMaterial({
    color: 0xffffff, metalness: 1, roughness: 0.06, clearcoat: 1, clearcoatRoughness: 0.04,
    iridescence: 0.9, iridescenceIOR: 1.7, iridescenceThicknessRange: [250, 700], envMapIntensity: 1.3,
  });
  const darkGlass = new THREE.MeshPhysicalMaterial({ color: 0x2b2140, metalness: 0.7, roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.04 });

  const extrude = (shape, depth, bevel) =>
    new THREE.ExtrudeGeometry(shape, {
      depth, curveSegments: 28, bevelEnabled: true,
      bevelThickness: bevel, bevelSize: bevel * 0.8, bevelSegments: 6,
    }).center();

  /* ------------------------------------------------ 1. plume vectorielle */
  const pen = new THREE.Group();
  {
    const nib = new THREE.Group();
    const s = new THREE.Shape();
    s.moveTo(0, 1.25);
    s.bezierCurveTo(0.26, 0.92, 0.64, 0.36, 0.55, -0.15);
    s.lineTo(0.43, -0.6);
    s.lineTo(-0.43, -0.6);
    s.lineTo(-0.55, -0.15);
    s.bezierCurveTo(-0.64, 0.36, -0.26, 0.92, 0, 1.25);
    const body = new THREE.Mesh(extrude(s, 0.2, 0.1), chrome);
    body.position.y = 0.325; // .center() a recentré la forme
    nib.add(body);
    const holeGeo = new THREE.CylinderGeometry(0.16, 0.16, 0.05, 40);
    const slitGeo = new RoundedBoxGeometry(0.06, 1.05, 0.05, 2, 0.02);
    [0.215, -0.215].forEach((z) => {
      const hole = new THREE.Mesh(holeGeo, blueMat);
      hole.rotation.x = Math.PI / 2;
      hole.position.set(0, -0.05, z);
      nib.add(hole);
      const slit = new THREE.Mesh(slitGeo, blueMat);
      slit.position.set(0, 0.5, z);
      nib.add(slit);
    });
    const prof = [[0, -0.18], [0.47, -0.18], [0.53, -0.12], [0.545, 0], [0.53, 0.12], [0.47, 0.18], [0, 0.18]].map(([x, y]) => new THREE.Vector2(x, y));
    const collar = new THREE.Mesh(new THREE.LatheGeometry(prof, 48), purple);
    collar.scale.set(1, 1, 0.55);
    collar.position.y = -0.72;
    nib.add(collar);
    nib.rotation.z = -0.55;
    nib.position.set(-0.2, -0.3, 0.05);
    pen.add(nib);

    const arc = new THREE.CatmullRomCurve3([
      [-1.1, 0.4], [-0.8, 0.85], [-0.25, 1.02], [0.42, 0.8], [0.8, 0.25], [0.9, -0.3], [0.74, -0.72],
    ].map(([x, y]) => new THREE.Vector3(x, y, -0.12)));
    pen.add(new THREE.Mesh(new THREE.TubeGeometry(arc, 80, 0.045, 14), purple));
    const handle = new THREE.LineCurve3(new THREE.Vector3(-0.42, 1.34, -0.12), new THREE.Vector3(1.28, 0.26, -0.12));
    pen.add(new THREE.Mesh(new THREE.TubeGeometry(handle, 8, 0.035, 12), purple));
    const knobGeo = new THREE.SphereGeometry(0.1, 24, 16);
    [[-0.42, 1.34], [1.28, 0.26]].forEach(([x, y]) => {
      const k = new THREE.Mesh(knobGeo, purple);
      k.position.set(x, y, -0.12);
      pen.add(k);
    });
    const sq = new RoundedBoxGeometry(0.34, 0.34, 0.2, 4, 0.08);
    [[-1.1, 0.4], [0.42, 0.8], [0.74, -0.72]].forEach(([x, y]) => {
      const b = new THREE.Mesh(sq, lilac);
      b.position.set(x, y, -0.12);
      b.rotation.z = 0.12;
      pen.add(b);
    });
  }

  /* -------------------------------------------- 2. curseur chromé irisé */
  const cursor = new THREE.Group();
  {
    const s = new THREE.Shape();
    s.moveTo(0, 1.1);
    s.lineTo(0.8, 0.3);
    s.lineTo(0.22, 0.3);
    s.lineTo(0.22, -0.82);
    s.absarc(0, -0.82, 0.22, 0, Math.PI, true);
    s.lineTo(-0.22, 0.3);
    s.lineTo(-0.8, 0.3);
    s.lineTo(0, 1.1);
    const arrow = new THREE.Mesh(extrude(s, 0.16, 0.16), iris);
    arrow.rotation.z = -Math.PI / 4;
    cursor.add(arrow);
  }

  /* ------------------------------------- 3. pipette et pastilles de couleur */
  const dropper = new THREE.Group();
  {
    const cols = [new THREE.Color(0x3a1bb0), new THREE.Color(0x8a22c8), new THREE.Color(0xd8267e), new THREE.Color(0xff4f1a)];
    const lerp = (t) => {
      const x = t * (cols.length - 1), i = Math.min(Math.floor(x), cols.length - 2);
      return cols[i].clone().lerp(cols[i + 1], x - i);
    };
    const n = 8, span = (Math.PI * 2) / n * 0.74;
    for (let k = 0; k < n; k++) {
      const a = Math.PI / 8 + (k * Math.PI * 2) / n;
      const s = new THREE.Shape();
      s.absarc(0, 0, 1.32, -span / 2, span / 2, false);
      s.absarc(0, 0, 0.8, span / 2, -span / 2, true);
      const geo = extrude(s, 0.08, 0.05);
      const c = lerp((1 + Math.cos(a)) / 2);
      const mat = new THREE.MeshPhysicalMaterial({
        color: c, emissive: c, emissiveIntensity: 0.3, roughness: 0.15, envMapIntensity: 0.6,
        clearcoat: 1, clearcoatRoughness: 0.05, transparent: true, opacity: 0.93,
      });
      const tile = new THREE.Mesh(geo, mat);
      const r = 1.06;
      tile.position.set(Math.cos(a) * r, Math.sin(a) * r, 0);
      tile.rotation.z = a;
      dropper.add(tile);
    }
    const prof = [
      [0.0, -1.25], [0.03, -1.24], [0.05, -1.1], [0.075, -0.6], [0.09, 0.62], [0.17, 0.64], [0.18, 0.7],
      [0.17, 0.76], [0.12, 0.78], [0.13, 0.9], [0.14, 1.2], [0.12, 1.33], [0.07, 1.39], [0, 1.41],
    ].map(([x, y]) => new THREE.Vector2(x, y));
    const tube = new THREE.Mesh(new THREE.LatheGeometry(prof, 40), darkGlass);
    tube.rotation.z = -0.72;
    tube.rotation.x = 0.35;
    tube.position.set(0.15, 0.05, 0.3);
    dropper.add(tube);
  }

  const items = [
    { g: pen, scale: 0.92, speed: 0.32, phase: 0.0 },
    { g: cursor, scale: 0.78, speed: -0.26, phase: 1.7 },
    { g: dropper, scale: 0.72, speed: 0.22, phase: 3.1 },
  ];
  items.forEach((it) => { it.g.scale.setScalar(it.scale); scene.add(it.g); });

  /* --------------------------------------- disposition selon la place */
  const layout = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const wide = w / h > 1.5;
    if (wide) {
      // mobile : les trois en ligne
      camera.position.z = 10;
      pen.position.set(-2.9, 0, 0);
      cursor.position.set(0.05, 0, 0);
      dropper.position.set(2.95, 0, 0);
    } else {
      // ordinateur : en triangle décalé
      camera.position.z = 14.5;
      pen.position.set(-0.5, 2.0, 0);
      cursor.position.set(1.05, -0.1, 0);
      dropper.position.set(-0.45, -2.15, 0);
    }
    items.forEach((it) => (it.base = it.g.position.y));
  };
  layout();
  addEventListener("resize", layout);

  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clock = new THREE.Clock();
  let visible = true, running = false;

  const frame = () => {
    const t = clock.getElapsedTime();
    items.forEach((it, i) => {
      it.g.rotation.y = it.phase + t * it.speed;
      it.g.rotation.x = Math.sin(t * 0.5 + i) * 0.12;
      it.g.position.y = it.base + Math.sin(t * 0.8 + i * 2) * 0.08;
    });
    renderer.render(scene, camera);
  };
  const loop = () => {
    if (!visible || document.hidden) { running = false; return; }
    frame();
    requestAnimationFrame(loop);
  };
  const play = () => { if (!running && !reduce) { running = true; requestAnimationFrame(loop); } };

  if (reduce) {
    items.forEach((it) => (it.g.rotation.y = it.phase * 0.3));
    renderer.render(scene, camera);
  } else {
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) play(); }).observe(canvas);
    document.addEventListener("visibilitychange", play);
    play();
  }
  hero && hero.classList.add("is-3d");
};

const go = () => ("requestIdleCallback" in window ? requestIdleCallback(start, { timeout: 1500 }) : setTimeout(start, 300));
if (document.readyState === "complete") go();
else addEventListener("load", go);
