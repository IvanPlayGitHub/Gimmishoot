import * as THREE from 'three';

const canvas = document.querySelector('#world-canvas');
const scene = new THREE.Scene();
scene.background = new THREE.Color('#a9dfe9');
scene.fog = new THREE.Fog('#dcebd8', 35, 100);

const camera = new THREE.PerspectiveCamera(48, innerWidth / innerHeight, .1, 180);
camera.position.set(0, 9, 25);
camera.lookAt(0, 3, -9);

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setSize(innerWidth, innerHeight);
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;

scene.add(new THREE.HemisphereLight('#f0fbff', '#75905b', 2));
const sun = new THREE.DirectionalLight('#fff1cf', 2.8);
sun.position.set(-15, 24, 12);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
scene.add(sun);

const material = (color) => new THREE.MeshStandardMaterial({ color, roughness: 1, flatShading: true });
function block(w, h, d, color, x, y, z, rotation = 0) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material(color));
  mesh.position.set(x, y, z);
  mesh.rotation.y = rotation;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  scene.add(mesh);
}
const floor = new THREE.Mesh(new THREE.PlaneGeometry(180, 180), material('#80c477'));
floor.rotation.x = -Math.PI / 2;
floor.position.y = -.1;
floor.receiveShadow = true;
scene.add(floor);

// Distant chunky hills.
for (let i = 0; i < 14; i++) {
  const hill = new THREE.Mesh(new THREE.ConeGeometry(7 + (i % 3) * 2, 9 + (i % 4) * 2, 5), material(i % 2 ? '#83bd8c' : '#a2ce88'));
  hill.position.set((i - 6.5) * 8, 3, -38 - (i % 3) * 5);
  hill.rotation.y = i * .6;
  scene.add(hill);
}

// Simple colorful arena structures in the panorama.
block(18, 1.3, 10, '#e8b65d', 1, 1.2, -9, -.08);
block(8, 2, 5, '#e98b65', -10, 1.5, -15, .16);
block(7, 1.6, 5, '#65b9d1', 12, 1.1, -18, -.12);
block(5, 5, 5, '#e6d16c', -18, 2.5, -27, .1);
block(5, 7, 5, '#e78b79', 19, 3.5, -30, -.1);
block(7, .8, 3, '#f2d46f', 0, 4.3, -22, .1);

for (const [x, z] of [[-25,-15],[-29,-30],[26,-13],[31,-32],[-5,-38]]) {
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(.35,.5,3,6), material('#93613e'));
  trunk.position.set(x,1.4,z); scene.add(trunk);
  const crown = new THREE.Mesh(new THREE.IcosahedronGeometry(2.2,0), material('#55a96a'));
  crown.position.set(x,3.7,z); scene.add(crown);
}

const clouds = [];
for (let i = 0; i < 8; i++) {
  const cloud = new THREE.Group();
  for (let j = 0; j < 4; j++) {
    const puff = new THREE.Mesh(new THREE.IcosahedronGeometry(1.25 + (j % 2) * .3, 1), material('#fffdf4'));
    puff.position.set(j * 1.25 - 1.8, (j % 2) * .3, 0);
    cloud.add(puff);
  }
  cloud.position.set(-30 + i * 8, 14 + (i % 3), -42 - (i % 2) * 8);
  scene.add(cloud); clouds.push(cloud);
}

let pointer = 0;
addEventListener('pointermove', e => { pointer = (e.clientX / innerWidth - .5) * 2; });
const clock = new THREE.Clock();
function frame() {
  const t = clock.getElapsedTime();
  camera.position.x += (pointer * 1.5 - camera.position.x) * .012;
  camera.position.y = 9 + Math.sin(t * .35) * .25;
  camera.lookAt(pointer * .5, 3, -9);
  clouds.forEach((c, i) => { c.position.x += Math.sin(t * .1 + i) * .0015; });
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
frame();

addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
});

const modal = document.querySelector('#modal');
const title = document.querySelector('#modal-title');
const copy = document.querySelector('#modal-text');
const close = () => { modal.hidden = true; };

document.querySelector('[data-action="play"]').addEventListener('click', () => {
  title.textContent = 'ИГРА СКОРО!';
  copy.textContent = 'Игровой режим ещё создаётся. Скоро здесь начнутся матчи.';
  modal.hidden = false;
});
document.querySelector('[data-action="settings"]').addEventListener('click', () => {
  title.textContent = 'НАСТРОЙКИ';
  copy.textContent = 'Настройки графики, звука и управления добавим следующим этапом.';
  modal.hidden = false;
});
document.querySelector('[data-action="exit"]').addEventListener('click', () => {
  title.textContent = 'УЖЕ УХОДИШЬ?';
  copy.textContent = 'Браузер не разрешает сайту закрывать вкладку, если она открыта не самим сайтом. Можешь просто закрыть эту вкладку.';
  modal.hidden = false;
});
document.querySelector('.modal-close').addEventListener('click', close);
modal.addEventListener('click', e => { if (e.target === modal) close(); });
addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

const modal = document.getElementById("modal");

const modalTitle = document.getElementById("modal-title");
const modalText = document.getElementById("modal-text");

function showModal(title, text) {
    modalTitle.textContent = title;
    modalText.textContent = text;
    modal.hidden = false;
}

document.querySelector('[data-action="play"]')
    .addEventListener("click", () => {
        showModal(
            "СКОРО!",
            "Игровой режим пока находится в разработке."
        );
    });

document.querySelector('[data-action="settings"]')
    .addEventListener("click", () => {
        showModal(
            "НАСТРОЙКИ",
            "Настройки появятся здесь."
        );
    });

document.querySelector('[data-action="exit"]')
    .addEventListener("click", () => {
        showModal(
            "ВЫЙТИ?",
            "Можешь закрыть эту вкладку. Браузер не позволяет сайту принудительно закрыть её."
        );
    });

document.getElementById("modal-close")
    .addEventListener("click", () => {
        modal.hidden = true;
    });

modal.addEventListener("click", (event) => {
    if (event.target === modal) {
        modal.hidden = true;
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        modal.hidden = true;
    }
});
