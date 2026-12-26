import * as THREE from "three";

const V = THREE.Vector3;
const PALETTE = ["#9b7bff", "#ff5c8f", "#ffd166", "#3dd6f5"].map((c) => new THREE.Color(c));
const rand = (a: number, b: number) => a + Math.random() * (b - a);
const jitter = (k: number) => new V().randomDirection().multiplyScalar(k);

// Translucent-looking membrane: dark core, bright rim, grain, travelling and firing signals
const vertexShader = `
  attribute vec3 color; attribute float along; attribute float soma;
  varying vec3 c, n, e, w; varying float a, s;
  void main(){ c=color; a=along; s=soma; w=position;
    vec4 m=modelViewMatrix*vec4(position,1.); e=-m.xyz; n=normalMatrix*normal;
    gl_Position=projectionMatrix*m; }`;
const fragmentShader = `
  uniform float t; varying vec3 c, n, e, w; varying float a, s;
  void main(){
    vec3 N=normalize(n), E=normalize(e);
    float rim=pow(1.-abs(dot(N,E)),2.2);
    float grain=.75+.25*sin(w.x*23.+sin(w.y*17.))*sin(w.z*19.+sin(w.x*13.));
    float light=max(dot(N,normalize(vec3(.4,.7,.6))),0.);
    vec3 col=c*(.05+.18*light)*grain + c*rim*.85;
    if(s>.5){
      float fire=pow(.5+.5*sin(t*1.7+a*40.),24.);
      col+=c*pow(max(dot(N,E),0.),6.)*(.5+fire*2.5);
    } else {
      float p=pow(fract(a*.22-t*.45),24.);
      col+=mix(c,vec3(1.),.5)*p*3.;
    }
    float fog=exp(-length(e)*.055);
    gl_FragColor=vec4(mix(vec3(.0015,.0012,.005),col,fog),1.);
  }`;

export function buildNeurons(time: { value: number }) {
  const pos: number[] = [], nor: number[] = [], col: number[] = [], along: number[] = [], soma: number[] = [];
  const push = (p: THREE.Vector3, n: THREE.Vector3, c: THREE.Color, a: number, s: number) => {
    pos.push(p.x, p.y, p.z); nor.push(n.x, n.y, n.z); col.push(c.r, c.g, c.b); along.push(a); soma.push(s);
  };

  // A curved tube that narrows from r0 to r1. `beads` adds the swellings seen along an axon.
  function tube(a: THREE.Vector3, b: THREE.Vector3, r0: number, r1: number, c: THREE.Color,
                from: number, dir: number, steps: number, beads = 0) {
    const len = a.distanceTo(b);
    const mid = a.clone().lerp(b, 0.5).add(jitter(len * 0.22));
    const curve = new THREE.CatmullRomCurve3([a, a.clone().lerp(mid, 0.6).add(jitter(len * 0.07)),
      mid, mid.clone().lerp(b, 0.5).add(jitter(len * 0.07)), b]);
    const f = curve.computeFrenetFrames(steps, false);
    const sides = 6;
    const vert = (i: number, j: number) => {
      const k = i / steps, ang = (j / sides) * Math.PI * 2;
      const n = f.normals[i].clone().multiplyScalar(Math.cos(ang)).addScaledVector(f.binormals[i], Math.sin(ang));
      const r = THREE.MathUtils.lerp(r0, r1, k) * (1 + beads * Math.pow(Math.sin(k * len * 5), 8));
      return [curve.getPointAt(k).addScaledVector(n, r), n, c, from + dir * k * len, 0] as const;
    };
    for (let i = 0; i < steps; i++)
      for (let j = 0; j < sides; j++)
        for (const [di, dj] of [[0, 0], [1, 0], [0, 1], [0, 1], [1, 0], [1, 1]]) push(...vert(i + di, j + dj));
  }

  function branch(start: THREE.Vector3, dir: THREE.Vector3, len: number, r: number, c: THREE.Color,
                  dist: number, level: number) {
    const end = start.clone().addScaledVector(dir, len);
    tube(start, end, r, r * 0.55, c, -dist, -1, 8); // dendrite signals travel toward the cell body
    if (level > 0)
      for (let i = 0; i < 2; i++)
        branch(end, dir.clone().add(jitter(0.8)).normalize(), len * 0.72, r * 0.55, c, dist + len, level - 1);
  }

  // Keep cell bodies away from the camera's flight path
  const clear = (p: THREE.Vector3) => {
    const d = THREE.MathUtils.clamp((-6 - p.z) / 78, 0, 1);
    return Math.hypot(p.x - (3.4 * (1 - d) + Math.sin(d * 7) * 0.8), p.y - Math.sin(d * 5) * 0.6) > 2.6;
  };
  const cells: { p: THREE.Vector3; c: THREE.Color; r: number }[] = [];
  while (cells.length < 90) {
    const p = new V(rand(-11, 12), rand(-7, 7), rand(-96, -7));
    if (clear(p) && cells.every((o) => o.p.distanceTo(p) > 2.5))
      cells.push({ p, c: PALETTE[Math.floor(-p.z / 17 + Math.random() * 0.7) % 4], r: rand(0.28, 0.55) });
  }

  const ball = new THREE.IcosahedronGeometry(1, 5);
  const verts = ball.getAttribute("position");
  cells.forEach(({ p, c, r }) => {
    // Irregular body that bulges where its dendrites grow out
    const roots = Array.from({ length: 6 }, () => new V().randomDirection());
    const shaped = Array.from({ length: verts.count }, (_, i) => {
      const d = new V().fromBufferAttribute(verts, i).normalize();
      const pull = roots.reduce((m, q) => m + Math.pow(Math.max(d.dot(q), 0), 14) * 0.75, 0);
      const bump = 1 + 0.1 * Math.sin(d.x * 7 + p.x) * Math.sin(d.y * 8) * Math.sin(d.z * 6 + p.z);
      return d.multiplyScalar(r * (bump + pull)).add(p);
    });
    const phase = Math.random();
    shaped.forEach((v) => push(v, v.clone().sub(p).normalize(), c, phase, 1));
    roots.forEach((q) =>
      branch(p.clone().addScaledVector(q, r * 1.6), q, rand(0.6, 1.2), r * 0.24, c, 0, 2));
  });
  ball.dispose();

  // Axons reach to nearby cells and end in a small synaptic knob
  cells.forEach((a) => {
    cells.filter((b) => b !== a)
      .sort((x, y) => a.p.distanceToSquared(x.p) - a.p.distanceToSquared(y.p))
      .slice(0, 2)
      .forEach((b) => {
        const end = b.p.clone().add(jitter(b.r * 1.5));
        tube(a.p, end, a.r * 0.14, 0.025, a.c, 0, 1, 28, 0.9);
        tube(end, end.clone().lerp(b.p, 0.25), 0.075, 0.01, a.c, a.p.distanceTo(end), 1, 4);
      });
  });

  const geometry = new THREE.BufferGeometry();
  const attr = (name: string, data: number[], size: number) =>
    geometry.setAttribute(name, new THREE.Float32BufferAttribute(data, size));
  attr("position", pos, 3); attr("normal", nor, 3); attr("color", col, 3);
  attr("along", along, 1); attr("soma", soma, 1);
  const material = new THREE.ShaderMaterial({
    vertexShader, fragmentShader, uniforms: { t: time }, side: THREE.DoubleSide,
  });
  return { mesh: new THREE.Mesh(geometry, material), geometry, material };
}
