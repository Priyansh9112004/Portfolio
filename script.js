const navLinksContainer = document.getElementById("navLinks");
const menuButton = document.querySelector(".menu-btn");
const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
const sections = document.querySelectorAll("main section[id]");

function toggleMenu() {
  const isOpen = navLinksContainer.classList.toggle("active");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.textContent = isOpen ? "✕" : "☰";
}

function closeMenu() {
  navLinksContainer.classList.remove("active");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.textContent = "☰";
}

navLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("click", (event) => {
  const clickedInsideNav = navLinksContainer.contains(event.target);
  const clickedMenuButton = menuButton.contains(event.target);

  if (!clickedInsideNav && !clickedMenuButton) {
    closeMenu();
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 820) {
    closeMenu();
  }
});

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => link.classList.remove("active"));
        const activeLink = document.querySelector(
          `.nav-links a[href="#${entry.target.id}"]`
        );
        if (activeLink) activeLink.classList.add("active");
      }
    });
  },
  {
    rootMargin: "-35% 0px -55% 0px",
    threshold: 0,
  }
);

sections.forEach((section) => sectionObserver.observe(section));

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".section").forEach((section) => {
  section.classList.add("reveal");
  revealObserver.observe(section);
});

window.addEventListener("load", () => {
  const loader = document.getElementById("pageLoader");
  if (loader) {
    loader.classList.add("hidden");
    setTimeout(() => loader.remove(), 450);
  }
});


/* Three.js ambient 3D data universe */
(function initThreePortfolio(){
  const canvas=document.getElementById('three-stage');
  if(!canvas || !window.THREE) return;
  const THREE=window.THREE;
  const scene=new THREE.Scene();
  const camera=new THREE.PerspectiveCamera(58,window.innerWidth/window.innerHeight,.1,100);
  camera.position.set(0,0,17);
  const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.7));
  renderer.setSize(window.innerWidth,window.innerHeight);
  renderer.setClearColor(0x000000,0);
  const world=new THREE.Group();scene.add(world);
  const pink=new THREE.MeshBasicMaterial({color:0xff328f,wireframe:true,transparent:true,opacity:.68});
  const violet=new THREE.MeshBasicMaterial({color:0x9b63ff,wireframe:true,transparent:true,opacity:.42});
  const glow=new THREE.MeshBasicMaterial({color:0xff70c1,transparent:true,opacity:.8});
  const ring=new THREE.Mesh(new THREE.TorusGeometry(4.6,.008,8,180),pink);ring.rotation.set(1.15,.25,.4);world.add(ring);
  const ring2=new THREE.Mesh(new THREE.TorusGeometry(6.3,.006,8,180),violet);ring2.rotation.set(.5,1.1,-.4);world.add(ring2);
  const cube=new THREE.Mesh(new THREE.IcosahedronGeometry(1.35,1),pink);cube.position.set(5.2,1.8,-3);world.add(cube);
  const cube2=new THREE.Mesh(new THREE.OctahedronGeometry(.8,1),violet);cube2.position.set(-5,-2,-2);world.add(cube2);
  const nodes=new THREE.Group();world.add(nodes);
  for(let i=0;i<28;i++){
    const a=i/28*Math.PI*2, r=5.2+(i%3)*.48;
    const dot=new THREE.Mesh(new THREE.SphereGeometry(.045+(i%4)*.012,8,8),glow);
    dot.position.set(Math.cos(a)*r,Math.sin(a)*r*.62,-1+(i%5)*-.45);nodes.add(dot);
    if(i%2===0){const line=new THREE.Mesh(new THREE.CylinderGeometry(.008,.008,r*.17,5),violet);line.position.copy(dot.position).multiplyScalar(.5);line.rotation.z=a;nodes.add(line)}
  }
  const count=850,positions=new Float32Array(count*3);
  for(let i=0;i<count;i++){positions[i*3]=(Math.random()-.5)*32;positions[i*3+1]=(Math.random()-.5)*22;positions[i*3+2]=(Math.random()-.5)*16-4}
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(positions,3));
  const particles=new THREE.Points(geo,new THREE.PointsMaterial({color:0xff8acb,size:.035,transparent:true,opacity:.58}));scene.add(particles);
  scene.add(new THREE.AmbientLight(0xffffff,.5));
  let mx=0,my=0,scroll=0;
  window.addEventListener('pointermove',e=>{mx=(e.clientX/window.innerWidth-.5)*.7;my=(e.clientY/window.innerHeight-.5)*.5},{passive:true});
  window.addEventListener('scroll',()=>{scroll=window.scrollY/Math.max(1,document.body.scrollHeight-window.innerHeight)},{passive:true});
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clock=new THREE.Clock();
  function render(){
    const t=clock.getElapsedTime();
    if(!reduced){
      world.rotation.y+=(mx*.22+scroll*.55-world.rotation.y)*.018;
      world.rotation.x+=(-my*.15+world.rotation.x*-1)*.01;
      ring.rotation.z=t*.035;ring2.rotation.x+=.0008;
      cube.rotation.x=t*.18;cube.rotation.y=t*.23;cube2.rotation.y=-t*.16;
      particles.rotation.y=t*.008;particles.rotation.x=Math.sin(t*.08)*.025;
    }
    camera.position.y+=( -scroll*2.4-camera.position.y)*.012;
    renderer.render(scene,camera);requestAnimationFrame(render);
  }render();
  window.addEventListener('resize',()=>{camera.aspect=window.innerWidth/window.innerHeight;camera.updateProjectionMatrix();renderer.setSize(window.innerWidth,window.innerHeight);renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.7))});
})();
