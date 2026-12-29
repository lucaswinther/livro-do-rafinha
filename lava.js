// O chão de lava: ondas, manchas e um risco de tinta por cima. Vira água quando a torneira abre.
import * as THREE from 'three/webgpu';
import { Fn, uniform, positionLocal, sin, smoothstep, mix, color, vec4 } from 'three/tsl';

export class Lava {
  constructor(x0, x1) {
    this.nivel = uniform(-2); this.frio = uniform(0); this.t = uniform(0); const m = new THREE.MeshBasicNodeMaterial({ transparent: true, depthTest: false, depthWrite: false });
    m.colorNode = Fn(() => {
      const x = positionLocal.x, y = positionLocal.y, t = this.t, topo = this.nivel.add(sin(x.mul(1.7).add(t.mul(1.5))).mul(0.065)).add(sin(x.mul(3.9).sub(t.mul(2.2))).mul(0.035)), d = topo.sub(y).toVar();
      const onda = sin(x.mul(1.3).add(sin(y.mul(3.1).add(t.mul(0.7))).mul(1.3)).add(t.mul(0.5))).mul(sin(y.mul(4.3).add(sin(x.mul(0.9).sub(t.mul(0.4))).mul(1.7)).sub(t.mul(0.35)))).toVar();
      const claro = smoothstep(0.42, 0.50, onda), escuro = smoothstep(0.40, 0.48, onda.negate()), f = this.frio, par = (a, b) => mix(color(a), color(b), f);
      const c = mix(par('#ff8a2e', '#6cc9ee'), par('#e8452c', '#3f9fd8'), smoothstep(0.1, 1.9, d)).toVar(); c.assign(mix(c, par('#ffc23e', '#a8e6fa'), claro.mul(0.85))); c.assign(mix(c, par('#cf3327', '#3a8fcc'), escuro.mul(0.55)));
      c.assign(mix(par('#fff0a0', '#ffffff'), c, smoothstep(0.13, 0.17, d.add(sin(x.mul(7).add(t.mul(2))).mul(0.03))))); c.assign(mix(par('#7a2030', '#2f5f8a'), c, smoothstep(0.030, 0.048, d)));
      return vec4(c, smoothstep(0.0, 0.02, d));
    })();
    this.m = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, 9).translate((x0 + x1) / 2, -3.4, 0), m); this.m.renderOrder = 1010; this.m.frustumCulled = false;
  }
  anda(dt) { this.t.value += dt; }
}
