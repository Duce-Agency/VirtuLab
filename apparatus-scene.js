import * as THREE from "./node_modules/three/build/three.module.js";
import { SVGRenderer } from "./node_modules/three/examples/jsm/renderers/SVGRenderer.js";

const canvas = document.querySelector("#apparatusCanvas");
const fallback = document.querySelector("#apparatusFallback");
const stage = document.querySelector(".apparatus-scene");

if (!(canvas instanceof HTMLCanvasElement) || !(stage instanceof HTMLElement)) {
  throw new Error("The apparatus viewer requires its canvas and stage elements.");
}

let renderer;
let rendererIsWebGL = false;
let renderElement = canvas;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  rendererIsWebGL = true;
} catch (error) {
  console.warn("WebGL is unavailable; using the vector 3D apparatus renderer.", error);
  try {
    renderer = new SVGRenderer();
    renderer.setQuality("high");
    renderer.setClearColor(0x263d42);
    renderer.domElement.classList.add("apparatus-svg-view");
    renderer.domElement.tabIndex = 0;
    renderer.domElement.setAttribute("role", "group");
    renderer.domElement.setAttribute(
      "aria-label",
      "Interactive 3D apparatus scene. Use arrow keys to rotate, or drag to rotate."
    );
    canvas.replaceWith(renderer.domElement);
    renderElement = renderer.domElement;
  } catch (fallbackError) {
    renderer = undefined;
    if (fallback) fallback.hidden = false;
    console.error("Could not initialise either apparatus renderer.", fallbackError);
  }
}

if (renderer) {
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x263d42, 13, 25);

  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 60);
  const cameraTarget = new THREE.Vector3(0, 1.45, 0);
  camera.position.set(7.4, 5.4, 9.2);
  camera.lookAt(cameraTarget);

  renderer.outputColorSpace = THREE.SRGBColorSpace;
  if (rendererIsWebGL) {
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  }

  scene.add(new THREE.HemisphereLight(0xdff8f3, 0x253332, 0.8));

  const keyLight = new THREE.DirectionalLight(0xfff3dd, 1.25);
  keyLight.position.set(-4, 9, 6);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.left = -7;
  keyLight.shadow.camera.right = 7;
  keyLight.shadow.camera.top = 8;
  keyLight.shadow.camera.bottom = -6;
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x9bded9, 0.55);
  rimLight.position.set(5, 6, -5);
  scene.add(rimLight);

  const materials = {
    steel: new THREE.MeshStandardMaterial({ color: 0xb9c4c3, metalness: 0.78, roughness: 0.25 }),
    darkSteel: new THREE.MeshStandardMaterial({ color: 0x687775, metalness: 0.78, roughness: 0.3 }),
    glass: new THREE.MeshPhysicalMaterial({
      color: 0xc9f5ed,
      metalness: 0,
      roughness: 0.08,
      transmission: 0.92,
      thickness: 0.16,
      transparent: true,
      opacity: 0.35,
      side: THREE.DoubleSide,
      depthWrite: false
    }),
    liquid: new THREE.MeshPhysicalMaterial({
      color: 0x62bfc0,
      roughness: 0.12,
      metalness: 0,
      transmission: 0.35,
      transparent: true,
      opacity: 0.76
    }),
    sample: new THREE.MeshPhysicalMaterial({
      color: 0xe59ecf,
      roughness: 0.13,
      transmission: 0.38,
      transparent: true,
      opacity: 0.78
    }),
    porcelain: new THREE.MeshStandardMaterial({ color: 0xf0f0e9, roughness: 0.26 }),
    plastic: new THREE.MeshPhysicalMaterial({
      color: 0xe1f6ee,
      roughness: 0.19,
      transmission: 0.38,
      transparent: true,
      opacity: 0.76
    }),
    label: new THREE.MeshStandardMaterial({ color: 0xf3f2e9, roughness: 0.72 })
  };

  function addMesh(parent, geometry, material, position, options = {}) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(...position);
    mesh.castShadow = options.castShadow !== false;
    mesh.receiveShadow = options.receiveShadow !== false;
    if (options.rotation) mesh.rotation.set(...options.rotation);
    if (options.scale) mesh.scale.set(...options.scale);
    parent.add(mesh);
    return mesh;
  }

  function makeTextSprite(text, options = {}) {
    const textureCanvas = document.createElement("canvas");
    textureCanvas.width = 256;
    textureCanvas.height = 96;
    const context = textureCanvas.getContext("2d");
    if (!context) throw new Error("Could not create apparatus scale labels.");
    context.clearRect(0, 0, textureCanvas.width, textureCanvas.height);
    context.fillStyle = options.color || "#e8f7f2";
    context.font = "600 38px Inter, Arial, sans-serif";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText(text, textureCanvas.width / 2, textureCanvas.height / 2);
    const texture = new THREE.CanvasTexture(textureCanvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true, depthWrite: false }));
    sprite.scale.set(options.width || 0.34, options.height || 0.13, 1);
    if (!rendererIsWebGL) sprite.visible = false;
    return sprite;
  }

  const tableMaterial = new THREE.MeshStandardMaterial({ color: 0x354943, roughness: 0.76 });
  addMesh(scene, new THREE.BoxGeometry(10, 0.22, 6.4), tableMaterial, [0, -0.13, 0]);
  addMesh(scene, new THREE.BoxGeometry(10, 0.035, 6.4), materials.steel, [0, -0.015, 0], { castShadow: false });

  const objects = new Map();
  const selectionMarker = new THREE.Mesh(
    new THREE.TorusGeometry(0.55, 0.018, 6, 24),
    new THREE.MeshBasicMaterial({ color: 0x73e0c9, transparent: true, opacity: 0.9 })
  );
  selectionMarker.rotation.x = Math.PI / 2;
  selectionMarker.position.y = 0.015;
  selectionMarker.visible = false;
  scene.add(selectionMarker);

  const stand = new THREE.Group();
  stand.position.set(-2.2, 0, 0.1);
  scene.add(stand);
  addMesh(stand, new THREE.CylinderGeometry(0.67, 0.74, 0.2, 24), materials.darkSteel, [0, 0.13, 0]);
  addMesh(stand, new THREE.CylinderGeometry(0.052, 0.052, 4.05, 16), materials.steel, [0, 2.23, 0]);
  addMesh(stand, new THREE.CylinderGeometry(0.08, 0.08, 0.12, 16), materials.darkSteel, [0, 4.28, 0]);
  objects.set("stand", { group: stand, marker: [-2.2, 0.02, 0.1] });

  const clamp = new THREE.Group();
  clamp.position.copy(stand.position);
  scene.add(clamp);
  addMesh(
    clamp,
    new THREE.CylinderGeometry(0.036, 0.036, 0.86, 16),
    materials.steel,
    [0.39, 3.18, 0],
    { rotation: [0, 0, Math.PI / 2] }
  );
  addMesh(clamp, new THREE.SphereGeometry(0.13, 12, 8), materials.darkSteel, [0.06, 3.18, 0]);
  addMesh(clamp, new THREE.TorusGeometry(0.16, 0.026, 6, 16), materials.steel, [0.82, 3.18, 0], {
    rotation: [Math.PI / 2, 0, 0]
  });
  addMesh(clamp, new THREE.TorusGeometry(0.16, 0.026, 6, 16), materials.steel, [0.82, 3.18, 0], {
    rotation: [Math.PI / 2, 0.5, 0]
  });
  addMesh(clamp, new THREE.CylinderGeometry(0.025, 0.025, 0.28, 12), materials.darkSteel, [0.06, 3.18, 0], {
    rotation: [0, 0, Math.PI / 2]
  });
  addMesh(clamp, new THREE.CylinderGeometry(0.028, 0.028, 0.2, 12), materials.darkSteel, [0.16, 3.33, 0.05], {
    rotation: [Math.PI / 2, 0, Math.PI / 2]
  });
  objects.set("clamp", { group: clamp, marker: [-1.4, 3.18, 0.1] });

  const burette = new THREE.Group();
  burette.position.set(-1.38, 0, 0.1);
  scene.add(burette);
  const tubeBottom = 0.58;
  const tubeTop = 3.42;
  const tubeHeight = tubeTop - tubeBottom;
  addMesh(
    burette,
    new THREE.CylinderGeometry(0.105, 0.105, tubeHeight, 20, 1, true),
    materials.glass,
    [0, (tubeTop + tubeBottom) / 2, 0],
    { castShadow: false }
  );
  addMesh(burette, new THREE.CylinderGeometry(0.084, 0.084, 2.2, 16), materials.liquid, [0, 2.27, 0]);
  addMesh(burette, new THREE.SphereGeometry(0.083, 12, 6), materials.liquid, [0, 3.37, 0], {
    scale: [1, 0.18, 1]
  });
  addMesh(burette, new THREE.TorusGeometry(0.106, 0.012, 6, 20), materials.glass, [0, tubeTop, 0]);

  for (let division = 0; division <= 500; division += 1) {
    const y = tubeTop - (division / 500) * (tubeHeight - 0.1);
    const isFiveMillilitres = division % 50 === 0;
    const isOneMillilitre = division % 10 === 0;
    const xStart = 0.04;
    const xEnd = isFiveMillilitres ? 0.14 : isOneMillilitre ? 0.12 : 0.1;
    const lineGeometry = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(xStart, y, 0.099),
      new THREE.Vector3(xEnd, y, 0.099)
    ]);
    burette.add(new THREE.Line(lineGeometry, new THREE.LineBasicMaterial({ color: 0xecfffa, transparent: true, opacity: 0.88 })));
    if (division % 100 === 0) {
      const label = makeTextSprite(String(division / 10), { width: 0.22, height: 0.1 });
      label.position.set(0.205, y, 0.1);
      burette.add(label);
    }
  }

  addMesh(burette, new THREE.BoxGeometry(0.33, 0.075, 0.1), materials.steel, [0, 0.56, 0]);
  addMesh(burette, new THREE.CylinderGeometry(0.035, 0.035, 0.3, 16), materials.darkSteel, [0, 0.48, 0.02], {
    rotation: [0, 0, Math.PI / 2]
  });
  addMesh(burette, new THREE.CylinderGeometry(0.026, 0.012, 0.38, 16), materials.glass, [0, 0.25, 0]);
  addMesh(burette, new THREE.SphereGeometry(0.045, 10, 6), materials.steel, [0, 0.56, 0.08], {
    scale: [1, 1, 0.58]
  });
  objects.set("burette", { group: burette, marker: [-1.38, 0.02, 0.1] });

  const tile = new THREE.Group();
  tile.position.set(-0.15, 0, 0.1);
  scene.add(tile);
  addMesh(tile, new THREE.BoxGeometry(1.55, 0.075, 1.3), materials.porcelain, [0, 0.055, 0]);
  objects.set("white-tile", { group: tile, marker: [-0.15, 0.02, 0.1] });

  const flask = new THREE.Group();
  flask.position.set(-0.15, 0.09, 0.1);
  scene.add(flask);
  const flaskProfile = [
    new THREE.Vector2(0.035, 0.02),
    new THREE.Vector2(0.4, 0.02),
    new THREE.Vector2(0.47, 0.09),
    new THREE.Vector2(0.46, 0.2),
    new THREE.Vector2(0.29, 0.72),
    new THREE.Vector2(0.14, 1.03),
    new THREE.Vector2(0.13, 1.55),
    new THREE.Vector2(0.105, 1.56),
    new THREE.Vector2(0.105, 1.02),
    new THREE.Vector2(0.27, 0.69),
    new THREE.Vector2(0.42, 0.2),
    new THREE.Vector2(0.4, 0.12),
    new THREE.Vector2(0.035, 0.12)
  ];
  addMesh(flask, new THREE.LatheGeometry(flaskProfile, 28), materials.glass, [0, 0, 0], { castShadow: false });
  const sampleProfile = [
    new THREE.Vector2(0.035, 0.13),
    new THREE.Vector2(0.39, 0.13),
    new THREE.Vector2(0.42, 0.2),
    new THREE.Vector2(0.33, 0.48),
    new THREE.Vector2(0.035, 0.48)
  ];
  addMesh(flask, new THREE.LatheGeometry(sampleProfile, 24), materials.sample, [0, 0, 0], { castShadow: false });
  addMesh(flask, new THREE.TorusGeometry(0.13, 0.018, 6, 20), materials.glass, [0, 1.56, 0]);
  objects.set("flask", { group: flask, marker: [-0.15, 0.02, 0.1] });

  const beaker = new THREE.Group();
  beaker.position.set(1.55, 0, -0.25);
  scene.add(beaker);
  addMesh(
    beaker,
    new THREE.CylinderGeometry(0.42, 0.38, 0.94, 24, 1, true),
    materials.glass,
    [0, 0.51, 0],
    { castShadow: false }
  );
  addMesh(beaker, new THREE.CylinderGeometry(0.38, 0.38, 0.045, 24), materials.glass, [0, 0.055, 0], {
    castShadow: false
  });
  addMesh(beaker, new THREE.TorusGeometry(0.42, 0.018, 6, 24), materials.glass, [0, 0.98, 0]);
  addMesh(beaker, new THREE.CylinderGeometry(0.355, 0.355, 0.28, 24), materials.liquid, [0, 0.21, 0], {
    castShadow: false
  });
  for (let mark = 0; mark < 5; mark += 1) {
    const y = 0.34 + mark * 0.12;
    const geometry = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0.29, y, 0.31),
      new THREE.Vector3(0.4, y, 0.31)
    ]);
    beaker.add(new THREE.Line(geometry, new THREE.LineBasicMaterial({ color: 0xeafffb, transparent: true, opacity: 0.75 })));
  }
  objects.set("beaker", { group: beaker, marker: [1.55, 0.02, -0.25] });

  function createBottle(parent, position, color, labelText) {
    const bottle = new THREE.Group();
    bottle.position.set(...position);
    parent.add(bottle);
    const bottleGlass = new THREE.MeshPhysicalMaterial({
      color,
      roughness: 0.15,
      transmission: 0.7,
      transparent: true,
      opacity: 0.65,
      side: THREE.DoubleSide
    });
    const profile = [
      new THREE.Vector2(0.03, 0),
      new THREE.Vector2(0.29, 0),
      new THREE.Vector2(0.31, 0.1),
      new THREE.Vector2(0.3, 0.76),
      new THREE.Vector2(0.2, 0.9),
      new THREE.Vector2(0.15, 0.95),
      new THREE.Vector2(0.15, 1.2),
      new THREE.Vector2(0.03, 1.2)
    ];
    addMesh(bottle, new THREE.LatheGeometry(profile, 24), bottleGlass, [0, 0, 0], { castShadow: false });
    addMesh(bottle, new THREE.CylinderGeometry(0.17, 0.17, 0.12, 16), materials.darkSteel, [0, 1.25, 0]);
    addMesh(bottle, new THREE.BoxGeometry(0.39, 0.28, 0.025), materials.label, [0, 0.48, 0.292], {
      castShadow: false
    });
    const label = makeTextSprite(labelText, { width: 0.42, height: 0.16, color: "#254343" });
    label.position.set(0, 0.49, 0.32);
    bottle.add(label);
    return bottle;
  }

  const washBottle = createBottle(scene, [2.78, 0.03, -0.1], 0xd4f1e9, "WASH");
  addMesh(washBottle, new THREE.CylinderGeometry(0.028, 0.028, 0.54, 12), materials.plastic, [0.2, 1.39, 0], {
    rotation: [0, 0, Math.PI / 2]
  });
  addMesh(washBottle, new THREE.CylinderGeometry(0.022, 0.01, 0.4, 12), materials.plastic, [0.46, 1.39, 0], {
    rotation: [0, 0, Math.PI / 2.3]
  });
  objects.set("wash-bottle", { group: washBottle, marker: [2.78, 0.02, -0.1] });

  const reagentBottle = createBottle(scene, [2.7, 0.03, 1.15], 0xe9f0e8, "SOLUTION");
  objects.set("reagent-bottle", { group: reagentBottle, marker: [2.7, 0.02, 1.15] });

  const pipette = new THREE.Group();
  pipette.position.set(0.95, 1.55, 1.7);
  scene.add(pipette);
  const pipetteGlass = materials.glass;
  addMesh(pipette, new THREE.CylinderGeometry(0.035, 0.035, 1.45, 12), pipetteGlass, [0, 0, 0], {
    castShadow: false
  });
  addMesh(pipette, new THREE.SphereGeometry(0.19, 16, 10), pipetteGlass, [0, 0, 0], {
    scale: [1.55, 1, 1],
    castShadow: false
  });
  addMesh(pipette, new THREE.CylinderGeometry(0.035, 0.012, 0.44, 12), pipetteGlass, [0, -1.28, 0], {
    castShadow: false
  });
  addMesh(pipette, new THREE.CylinderGeometry(0.025, 0.008, 0.44, 12), pipetteGlass, [0, 1.28, 0], {
    castShadow: false
  });
  addMesh(pipette, new THREE.TorusGeometry(0.05, 0.009, 6, 16), materials.steel, [0, 0.54, 0], {
    rotation: [Math.PI / 2, 0, 0]
  });
  objects.set("pipette", { group: pipette, marker: [0.95, 0.02, 1.7] });

  const pipetteFiller = new THREE.Group();
  pipetteFiller.position.set(1.75, 0.78, 1.8);
  pipetteFiller.scale.setScalar(0.82);
  scene.add(pipetteFiller);
  const rubber = new THREE.MeshStandardMaterial({ color: 0x4ca993, roughness: 0.48 });
  const valveButtonA = new THREE.MeshStandardMaterial({ color: 0xc7ad78, roughness: 0.42 });
  const valveButtonS = new THREE.MeshStandardMaterial({ color: 0x739bb9, roughness: 0.42 });
  const valveButtonE = new THREE.MeshStandardMaterial({ color: 0xb77b80, roughness: 0.42 });
  addMesh(pipetteFiller, new THREE.SphereGeometry(0.34, 18, 12), rubber, [0, 0, 0], {
    scale: [0.92, 1.1, 0.92]
  });
  addMesh(pipetteFiller, new THREE.CylinderGeometry(0.12, 0.1, 0.2, 16), rubber, [0, -0.35, 0]);
  addMesh(pipetteFiller, new THREE.CylinderGeometry(0.075, 0.07, 0.32, 16), materials.glass, [0, -0.59, 0]);
  addMesh(pipetteFiller, new THREE.CylinderGeometry(0.09, 0.09, 0.1, 16), materials.steel, [0, 0.41, 0]);
  addMesh(pipetteFiller, new THREE.CylinderGeometry(0.075, 0.075, 0.16, 16), valveButtonA, [0, 0.53, 0]);
  addMesh(pipetteFiller, new THREE.CylinderGeometry(0.07, 0.07, 0.13, 16), valveButtonS, [-0.28, 0.02, 0]);
  addMesh(pipetteFiller, new THREE.CylinderGeometry(0.07, 0.07, 0.13, 16), valveButtonE, [0.28, 0.02, 0]);
  objects.set("pipette-filler", { group: pipetteFiller, marker: [1.75, 0.02, 1.8] });

  const funnel = new THREE.Group();
  funnel.position.set(0.8, 0, -1.35);
  scene.add(funnel);
  const funnelProfile = [
    new THREE.Vector2(0.035, 0.025),
    new THREE.Vector2(0.072, 0.025),
    new THREE.Vector2(0.072, 0.42),
    new THREE.Vector2(0.415, 1.02),
    new THREE.Vector2(0.45, 1.08),
    new THREE.Vector2(0.435, 1.12),
    new THREE.Vector2(0.39, 1.12),
    new THREE.Vector2(0.055, 0.41),
    new THREE.Vector2(0.055, 0.025)
  ];
  addMesh(funnel, new THREE.LatheGeometry(funnelProfile, 28), materials.glass, [0, 0, 0], {
    castShadow: false
  });
  addMesh(funnel, new THREE.TorusGeometry(0.43, 0.018, 6, 24), materials.glass, [0, 1.1, 0]);
  objects.set("funnel", { group: funnel, marker: [0.8, 0.02, -1.35] });

  const selected = { key: "burette" };
  let renderRequested = false;

  function selectApparatus(key) {
    const selectedObject = objects.get(key);
    if (!selectedObject) return;
    selected.key = key;
    for (const [objectKey, value] of objects) {
      const active = objectKey === key;
      value.group.scale.setScalar(active ? 1.045 : 1);
    }
    selectionMarker.position.set(...selectedObject.marker);
    selectionMarker.visible = true;
    requestRender();
  }

  const details = {
    burette: {
      category: "Volumetric apparatus",
      title: "Burette",
      description: "A graduated glass tube with a tap, used to deliver a measured, variable volume of solution.",
      facts: ["50 mL", "0.1 mL intervals", "Scale · tap · jet", "At eye level"]
    },
    stand: {
      category: "Support equipment",
      title: "Retort stand",
      description: "A weighted base and upright metal rod provide a stable support for clamps and laboratory apparatus.",
      facts: ["Heavy metal base", "Upright rod", "Threaded support point", "Check stability"]
    },
    clamp: {
      category: "Support equipment",
      title: "Boss head and clamp",
      description: "The boss head attaches to the stand rod; the clamp holds apparatus such as a burette securely.",
      facts: ["Metal construction", "Adjustable position", "Boss head · jaws · screw", "Tighten securely"]
    },
    flask: {
      category: "Reaction vessel",
      title: "Conical flask",
      description: "The wide base allows swirling while the narrow neck helps reduce splashing during mixing.",
        facts: ["Common laboratory size", "Graduations approximate", "Wide base · narrow neck", "Swirl to mix"]
    },
    pipette: {
      category: "Volumetric apparatus",
      title: "Volumetric pipette",
      description: "A fixed-volume pipette transfers one accurate volume when used with a suitable pipette filler.",
      facts: ["20 mL shown", "Single calibration mark", "Bulb · mark · tip", "Drain by gravity"]
    },
    "pipette-filler": {
      category: "Pipette accessory",
      title: "Three-valve pipette filler",
      description: "A rubber filler helps draw liquid into a pipette without mouth pipetting. Its valves control air release, suction and liquid delivery.",
      facts: ["Three-valve type", "Rubber bulb", "A · S · E valves", "Never mouth-pipette"]
    },
    funnel: {
      category: "Transfer equipment",
      title: "Filter funnel",
      description: "A glass funnel guides liquids into narrow-necked vessels and can hold filter paper for filtration.",
      facts: ["Glass shown", "No measuring scale", "Bowl · stem · rim", "Support during pouring"]
    },
    beaker: {
      category: "General equipment",
      title: "Beaker",
      description: "A general-purpose vessel for holding, mixing or pouring liquids. Its graduations are not precision measurements.",
      facts: ["250 mL shown", "Approximate graduations", "Spout · body · base", "Not for precise volume"]
    },
    "wash-bottle": {
      category: "Rinsing equipment",
      title: "Wash bottle",
      description: "A squeezable bottle with a delivery tube, commonly used to rinse apparatus with distilled water.",
      facts: ["Flexible plastic", "Distilled water", "Bottle · cap · nozzle", "Direct flow carefully"]
    },
    "reagent-bottle": {
      category: "Storage equipment",
      title: "Reagent bottle",
      description: "A labelled bottle used to store laboratory solutions. The label should identify its contents and hazards.",
      facts: ["Glass shown", "Use a clear label", "Body · neck · stopper", "Follow hazard label"]
    },
    "white-tile": {
      category: "Observation aid",
      title: "White tile",
      description: "A white background beneath a flask increases contrast and makes a subtle indicator colour change easier to observe.",
      facts: ["White porcelain", "Non-measuring surface", "Flat · light-coloured", "Place under flask"]
    }
  };

  const detailCategory = document.querySelector("#apparatusCategory");
  const detailTitle = document.querySelector("#apparatusTitle");
  const detailDescription = document.querySelector("#apparatusDescription");
  const detailFacts = [...document.querySelectorAll("[data-apparatus-fact]")];
  const libraryItems = [...document.querySelectorAll(".library-item[data-apparatus]")];

  function updateApparatusDetails(key) {
    const detail = details[key];
    if (!detail) return;
    selectApparatus(key);
    if (detailCategory) detailCategory.textContent = detail.category;
    if (detailTitle) detailTitle.textContent = detail.title;
    if (detailDescription) detailDescription.textContent = detail.description;
    detailFacts.forEach((element, index) => {
      const value = detail.facts[index];
      if (value) element.textContent = value;
    });
    libraryItems.forEach((item) => {
      const active = item.dataset.apparatus === key;
      item.classList.toggle("selected", active);
      item.setAttribute("aria-pressed", String(active));
    });
  }

  libraryItems.forEach((item) => {
    item.addEventListener("click", () => updateApparatusDetails(item.dataset.apparatus || ""));
  });
  updateApparatusDetails(selected.key);

  let pointerDown = false;
  let previousX = 0;
  let previousY = 0;
  let yaw = 0;
  let pitch = 0;

  renderElement.addEventListener("pointerdown", (event) => {
    pointerDown = true;
    previousX = event.clientX;
    previousY = event.clientY;
    renderElement.setPointerCapture(event.pointerId);
    renderElement.classList.add("is-dragging");
  });

  renderElement.addEventListener("pointermove", (event) => {
    if (!pointerDown) return;
    yaw += (event.clientX - previousX) * 0.008;
    pitch = THREE.MathUtils.clamp(pitch + (event.clientY - previousY) * 0.005, -0.25, 0.55);
    previousX = event.clientX;
    previousY = event.clientY;
    requestRender();
  });

  function stopDragging() {
    pointerDown = false;
    renderElement.classList.remove("is-dragging");
  }
  renderElement.addEventListener("pointerup", stopDragging);
  renderElement.addEventListener("pointercancel", stopDragging);

  let cameraDistance = 13;
  let userHasZoomed = false;
  renderElement.addEventListener("wheel", (event) => {
    event.preventDefault();
    cameraDistance = THREE.MathUtils.clamp(cameraDistance + event.deltaY * 0.008, 8, 19);
    userHasZoomed = true;
    requestRender();
  }, { passive: false });

  renderElement.addEventListener("keydown", (event) => {
    const keyChanges = {
      ArrowLeft: [-0.12, 0],
      ArrowRight: [0.12, 0],
      ArrowUp: [0, -0.08],
      ArrowDown: [0, 0.08]
    };
    const change = keyChanges[event.key];
    if (!change) return;
    event.preventDefault();
    yaw += change[0];
    pitch = THREE.MathUtils.clamp(pitch + change[1], -0.25, 0.55);
    requestRender();
  });

  function resizeRenderer() {
    const { width, height } = stage.getBoundingClientRect();
    if (width <= 0 || height <= 0) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    if (!userHasZoomed) {
      cameraDistance = THREE.MathUtils.clamp(13 / Math.min(camera.aspect, 1), 13, 19);
    }
    requestRender();
  }

  const resizeObserver = new ResizeObserver(resizeRenderer);
  resizeObserver.observe(stage);
  resizeRenderer();

  function requestRender() {
    if (renderRequested) return;
    renderRequested = true;
    requestAnimationFrame(render);
  }

  function render() {
    renderRequested = false;
    const horizontalDistance = Math.cos(pitch) * cameraDistance;
    camera.position.set(
      cameraTarget.x + Math.sin(yaw) * horizontalDistance,
      cameraTarget.y + Math.sin(pitch) * cameraDistance,
      cameraTarget.z + Math.cos(yaw) * horizontalDistance
    );
    camera.lookAt(cameraTarget);
    renderer.render(scene, camera);
  }

  if (fallback) fallback.hidden = true;
  requestRender();
}
