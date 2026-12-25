import * as THREE from 'three';

const canvas = document.querySelector('#world-canvas');
const scene = new THREE.Scene();
scene.background = new THREE.Color('#a9e3ed');
scene.fog = new THREE.Fog('#d9eddf', 28, 95);

const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 180);
camera.position.set(0, 8.5, 24);
camera.lookAt(0, 3, -8);

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;

scene.add(new THREE.HemisphereLight('#e9fbff', '#6d8b55', 2.0));
const sun = new THREE.DirectionalLight('#fff4d6', 3.0);
sun.position.set(-12, 22, 10);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
scene.add(sun);

const mat = (color, roughness = 1) => new THREE.MeshStandardMaterial({ color, roughness, flatShading: true });
const groundMat = mat('#82c879');
const ground = new THREE.Mesh(new THREE.PlaneGeometry(180, 180), groundMat);
ground.rotation.x = -Math.PI / 2;
ground.position.y = -0.15;
ground.receiveShadow = true;
scene.add(ground);

function box(w, h, d, color, x, y, z, rot = 0) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(color));
  mesh.position.set(x, y, z);
  mesh.rotation.y = rot;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  scene.add(mesh);
  return mesh;
}
function cylinder(rt, rb, h, color, x, y, z, sides = 8) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, sides), mat(color));
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  scene.add(mesh);
  return mesh;
}

// Low-poly hills and a playful arena skyline.
for (let i = 0; i < 13; i++) {
  const x = (i - 6) * 8 + (i % 2) * 2;
  const hill = new THREE.Mesh(new THREE.ConeGeometry(7 + (i % 3) * 2, 8 + (i % 4) * 2, 5), mat(i % 2 ? '#78bd91' : '#9bcf87'));
  hill.position.set(x, 2.5, -31 - (i % 3) * 5);
  hill.rotation.y = i * .7;
  hill.receiveShadow = true;
  scene.add(hill);
}

// Floating arena platforms, chunky cover and colorful towers.
box(17, 1.2, 9, '#e8b75f', 1, 1.3, -8, -.08);
box(8, 1.8, 4, '#e98b5e', -10, 1.4, -14, .18);
box(7, 1.5, 5, '#67b9d1', 12, 1.1, -18, -.15);
box(5, 5, 5, '#e7d36b', -17, 2.5, -25, .1);
box(5, 7, 5, '#e78b79', 18, 3.5, -28, -.12);
box(7, .8, 3, '#f4d36c', 0, 4.2, -20, .1);
cylinder(1.5, 1.5, 5, '#e96d54', -5, 2.5, -12, 7);
cylinder(1.2, 1.2, 4, '#5fb9cb', 8, 2, -24, 7);

// A few stylized trees.
for (const [x, z] of [[-23,-13],[-27,-27],[24,-12],[29,-31],[-5,-34]]) {
  cylinder(.35, .55, 3, '#93613e', x, 1.35, z, 6);
  const crown = new THREE.Mesh(new THREE.IcosahedronGeometry(2.1, 0), mat('#55aa69'));
  crown.position.set(x, 3.6, z);
  crown.castShadow = true;
  scene.add(crown);
}

// Soft clouds made from simple spheres.
const clouds = [];
for (let i = 0; i < 8; i++) {
  const group = new THREE.Group();
  const cloudMat = mat('#fffdf3');
  for (let j = 0; j < 4; j++) {
    const puff = new THREE.Mesh(new THREE.IcosahedronGeometry(1.2 + (j % 2) * .35, 1), cloudMat);
    puff.position.set(j * 1.25 - 1.8, (j % 2) * .35, 0);
    group.add(puff);
  }
  group.position.set(-28 + i * 8, 13 + (i % 3), -38 - (i % 2) * 8);
  scene.add(group);
  clouds.push(group);
}

// Colorful comic-style floating target balloons.
for (const [x, y, z, color] of [[-9,6,-7,'#ff7658'],[14,7,-13,'#ffe05d'],[3,8,-30,'#8bd8e8']]) {
  const balloon = new THREE.Mesh(new THREE.SphereGeometry(.8, 12, 8), mat(color));
  balloon.position.set(x,y,z);
  balloon.castShadow = true;
  scene.add(balloon);
  const string = new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,1.3,5), mat('#5c5547'));
  string.position.set(x,y-1,z);
  scene.add(string);
}

let pointerX = 0;
window.addEventListener('pointermove', (event) => {
  pointerX = (event.clientX / window.innerWidth - .5) * 2;
});

const clock = new THREE.Clock();
function animate() {
  const t = clock.getElapsedTime();
  camera.position.x += (pointerX * 1.4 - camera.position.x) * .012;
  camera.position.y = 8.5 + Math.sin(t * .35) * .25;
  camera.lookAt(pointerX * .6, 3, -8);
  clouds.forEach((cloud, i) => { cloud.position.x += Math.sin(t * .12 + i) * .0018; });
  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}
animate();

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});

// Menu interactions are intentionally placeholders until the game systems are added.
const modal = document.querySelector('#notice');
const modalTitle = document.querySelector('#modal-title');
const modalCopy = document.querySelector('#modal-copy');
const messages = {
  play: ['MATCHMAKING NOT READY', 'Игровая арена скоро откроется. Сейчас мы строим фундамент Gimmishoot!'],
  loadout: ['LOADOUT', 'Здесь появятся оружие, гиммики и косметические предметы.'],
  settings: ['SETTINGS', 'Настройки графики, звука и управления появятся здесь.'],
  about: ['ABOUT GIMMISHOOT', 'Небольшой браузерный 3D-шутер с большими гиммиками.']
};
document.querySelectorAll('.menu-button').forEach((button) => {
  button.addEventListener('click', () => {
    const [title, copy] = messages[button.dataset.action];
    modalTitle.textContent = title;
    modalCopy.textContent = copy;
    modal.hidden = false;
  });
});
document.querySelector('.modal-close').addEventListener('click', () => { modal.hidden = true; });
modal.addEventListener('click', (event) => { if (event.target === modal) modal.hidden = true; });
window.addEventListener('keydown', (event) => { if (event.key === 'Escape') modal.hidden = true; });
