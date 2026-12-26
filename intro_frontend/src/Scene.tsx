import { useEffect, useRef } from "react";
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { buildNeurons } from "./neurons";

const EYE_X = 3.4;
const PALETTE = ["#9b7bff", "#ff5c8f", "#ffd166", "#3dd6f5"].map((c) => new THREE.Color(c));

// The whole eye is drawn per pixel, so it stays sharp however close the camera gets.
const eyeShader = {
  vertexShader: `varying vec2 v; void main(){ v=(uv-.5)*vec2(6.,4.);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `varying vec2 v; uniform float t;
    float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
      return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
    void main(){
      float lid=1.55*(1.-pow(v.x/2.8,2.))-abs(v.y);
      float r=length(v), pupil=.44+.025*sin(t*1.3);
      if(lid<0.||r<pupil) discard;
      vec3 c=vec3(.42,.38,.45)*(1.-.22*r);
      c=mix(c,vec3(.35,.04,.08),smoothstep(.62,.8,n(v*7.))*smoothstep(1.3,2.6,r)*.5);
      if(r<1.28){
        vec2 d=v/r;
        float f=n(d*18.+r*2.)*.6+n(d*42.-r*5.)*.4;
        c=mix(vec3(.75,.3,.04),vec3(.02,.22,.55),smoothstep(.5,.85,r));
        c=mix(c,vec3(.05,.7,.9),smoothstep(.45,.8,f))*(.35+f);
        c*=1.-.85*smoothstep(1.08,1.28,r);
        c*=smoothstep(pupil,pupil+.14,r);
      }
      c*=smoothstep(0.,.7,lid)*.85+.15;
      c+=vec3(.3,.15,.8)*(1.-smoothstep(0.,.07,lid));
      c+=vec3(2.)*(1.-smoothstep(.07,.16,length(v-vec2(.5,.55))));
      gl_FragColor=vec4(c,1.);
    }`,
};

const pointShader = {
  vertexShader: `attribute vec3 color; attribute float size; varying vec3 c; varying float fade;
    void main(){ c=color; vec4 m=modelViewMatrix*vec4(position,1.);
      fade=exp(m.z*.045); gl_PointSize=size*300./-m.z; gl_Position=projectionMatrix*m; }`,
  fragmentShader: `varying vec3 c; varying float fade;
    void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.) discard;
      float a=pow(1.-d,2.); gl_FragColor=vec4(c*(a*.8+smoothstep(.35,0.,d)*2.)*fade,a); }`,
};

// Small particles drifting in the fluid around the cells
function buildDust() {
  const all = Array.from({ length: 1800 }, () =>
    new THREE.Vector3((Math.random() - 0.5) * 24, (Math.random() - 0.5) * 16, -3 - Math.random() * 100));
  const points = new THREE.BufferGeometry().setFromPoints(all);
  points.setAttribute("color", new THREE.Float32BufferAttribute(
    all.flatMap(() => PALETTE[Math.floor(Math.random() * 4)].toArray()), 3));
  points.setAttribute("size", new THREE.Float32BufferAttribute(all.map(() => 0.03 + Math.random() * 0.06), 1));
  return points;
}

export default function Scene({ sections }: { sections: number }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#000");
    const camera = new THREE.PerspectiveCamera(50, 1, 0.05, 200);
    const time = { value: 0 };

    const eyeGeo = new THREE.PlaneGeometry(6, 4);
    const eyeMat = new THREE.ShaderMaterial({ ...eyeShader, uniforms: { t: time } });
    for (const side of [-1, 1]) {
      const eye = new THREE.Mesh(eyeGeo, eyeMat);
      eye.position.x = side * EYE_X;
      scene.add(eye);
    }
    const glow = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending };
    const neurons = buildNeurons(time);
    const dust = buildDust();
    const pointMat = new THREE.ShaderMaterial({ ...pointShader, ...glow });
    scene.add(neurons.mesh, new THREE.Points(dust, pointMat));

    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.85, 0.5, 0.7);
    const output = new OutputPass();
    composer.addPass(bloom);
    composer.addPass(output);

    let startZ = 14, mx = 0, my = 0, frame = 0;
    const resize = () => {
      const w = window.innerWidth, h = window.innerHeight;
      renderer.setSize(w, h);
      composer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      startZ = Math.max(13, 14.5 / (0.933 * camera.aspect)); // keep both eyes in view
    };
    const move = (e: PointerEvent) => {
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move);
    resize();

    const progress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      return max > 0 ? (window.scrollY / max) * (sections - 1) : 0;
    };
    let s = progress();
    const tick = (ms: number) => {
      s += (progress() - s) * 0.07;
      time.value = still ? 0 : ms / 1000;
      const turn = THREE.MathUtils.smoothstep(s, 0, 0.8);   // pick the right eye
      const dive = THREE.MathUtils.smoothstep(s, 0.15, 1.7); // go through its pupil
      const deep = Math.max(0, (s - 1.7) / (sections - 2.7)); // travel inside
      camera.position.set(
        EYE_X * turn * (1 - deep) + Math.sin(deep * 7) * 0.8,
        Math.sin(deep * 5) * 0.6,
        THREE.MathUtils.lerp(startZ, -6, dive) - deep * 78,
      );
      const free = still ? 0 : dive; // stay straight until through the pupil
      camera.rotation.set(-my * 0.15 * free, -mx * 0.2 * free, Math.sin(deep * 3) * 0.12);
      composer.render();
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
      [eyeGeo, neurons.geometry, neurons.material, dust, eyeMat, pointMat, bloom, output, composer, renderer]
        .forEach((x) => x.dispose());
      renderer.domElement.remove();
    };
  }, [sections]);

  return <div className="canvas" ref={host} aria-hidden="true" />;
}
