import * as THREE from 'three';

/**
 * Builds a realistic sculpted 3D roasted coffee bean geometry with an S-curved center crease
 * and vertex colors that darken inside the furrow.
 */
export function createCoffeeBeanGeometry(): THREE.BufferGeometry {
  const geo = new THREE.SphereGeometry(0.24, 28, 20);
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);

  const outerColor = new THREE.Color('#5A2B16');
  const midColor = new THREE.Color('#3E1A0B');
  const creaseColor = new THREE.Color('#1A0702');
  const tempColor = new THREE.Color();

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    // Oval bean silhouette
    x *= 0.78;
    y *= 0.56;
    z *= 1.15;

    // Flatten the bottom/crease face slightly
    if (y < 0) {
      y *= 0.62;
    }

    // Natural slight S-curve along the center crease
    const sCurve = Math.sin(z * 5.2) * 0.018;
    const distFromCrease = Math.abs(x - sCurve);

    let creaseFactor = 0;
    if (y < 0.035) {
      const groove = Math.exp(-Math.pow(distFromCrease / 0.028, 2));
      const endFade = Math.max(0, 1 - Math.pow(z / 0.27, 4));
      creaseFactor = groove * endFade;
      y += creaseFactor * 0.085;
    }

    pos.setXYZ(i, x, y, z);

    // Subtle shading from roasted outer shell into the dark center furrow
    if (creaseFactor > 0.25) {
      tempColor.copy(midColor).lerp(creaseColor, Math.min(1, creaseFactor * 1.15));
    } else {
      const topHighlight = THREE.MathUtils.clamp((y + 0.1) / 0.25, 0, 1);
      tempColor.copy(midColor).lerp(outerColor, topHighlight);
    }

    colors[i * 3] = tempColor.r;
    colors[i * 3 + 1] = tempColor.g;
    colors[i * 3 + 2] = tempColor.b;
  }

  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds a glossy teardrop geometry for suspended coffee & caramel droplets.
 */
export function createDropletGeometry(): THREE.BufferGeometry {
  const points: THREE.Vector2[] = [];
  const steps = 18;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const y = (t - 0.35) * 0.26;
    // Rounded bulb at bottom, tapered tip at top
    const radius = Math.sin(t * Math.PI) * Math.pow(1 - t * 0.68, 0.85) * 0.095;
    points.push(new THREE.Vector2(Math.max(0.0005, radius), y));
  }
  const geo = new THREE.LatheGeometry(points, 20);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Generates a warm walnut wooden coaster texture procedurally on an offscreen canvas.
 */
export function createWoodCoasterTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#6B3E22';
    ctx.fillRect(0, 0, 512, 512);

    // Fine wood grain streaks
    for (let y = 0; y < 512; y += 2) {
      const shade = Math.sin(y * 0.08) * 14 + Math.cos(y * 0.23) * 8;
      const r = Math.min(255, Math.max(0, 108 + shade));
      const g = Math.min(255, Math.max(0, 62 + shade * 0.6));
      const b = Math.min(255, Math.max(0, 34 + shade * 0.35));
      ctx.fillStyle = `rgb(${r | 0}, ${g | 0}, ${b | 0})`;
      ctx.fillRect(0, y, 512, 2);
    }

    // Subtle organic grain waves
    ctx.strokeStyle = 'rgba(42, 18, 6, 0.22)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 38; i++) {
      ctx.beginPath();
      const baseY = (i / 38) * 512;
      ctx.moveTo(0, baseY);
      for (let x = 0; x <= 512; x += 32) {
        const wave = Math.sin(x * 0.015 + i * 0.7) * 6;
        ctx.lineTo(x, baseY + wave);
      }
      ctx.stroke();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * Custom GLSL shader material for gently swirling iced coffee + cream marbling.
 */
export function createCoffeeSwirlShaderMaterial(variant: 'iced' | 'mocha' = 'iced'): THREE.ShaderMaterial {
  const isMocha = variant === 'mocha';
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uDarkCoffee: { value: new THREE.Color(isMocha ? '#1C0803' : '#260D05') },
      uEspresso: { value: new THREE.Color(isMocha ? '#4A1F10' : '#5E2C15') },
      uCaramel: { value: new THREE.Color(isMocha ? '#8E4B23' : '#B87942') },
      uCream: { value: new THREE.Color(isMocha ? '#D5A77B' : '#EDD1AF') },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewPos;
      varying vec3 vLocalPos;

      void main() {
        vUv = uv;
        vLocalPos = position;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vNormal = normalize(normalMatrix * normal);
        vViewPos = -mvPosition.xyz;
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uDarkCoffee;
      uniform vec3 uEspresso;
      uniform vec3 uCaramel;
      uniform vec3 uCream;

      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewPos;
      varying vec3 vLocalPos;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash(i);
        float b = hash(i + vec2(1.0, 0.0));
        float c = hash(i + vec2(0.0, 1.0));
        float d = hash(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p = rot * p * 2.05;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        float t = uTime * 0.14;
        float angle = atan(vLocalPos.z, vLocalPos.x);
        float h = clamp((vLocalPos.y + 1.0) * 0.5, 0.0, 1.0);

        // Organic marbling coordinates wrapped seamlessly around cylinder angle
        vec2 p = vec2(cos(angle) * 1.45 + sin(angle) * 0.5, h * 3.1);
        float q = fbm(p + vec2(t, -t * 0.65));
        float r = fbm(p + 2.4 * vec2(q) + vec2(-t * 0.4, t * 0.5));

        // Vertical espresso gradient: deeper at top, creamier ribbons in lower-mid body
        float creamMask = smoothstep(0.32, 0.78, r) * (1.0 - smoothstep(0.58, 0.96, h));
        float caramelMask = smoothstep(0.25, 0.65, q) * (1.0 - smoothstep(0.75, 1.0, h));

        vec3 col = mix(uDarkCoffee, uEspresso, smoothstep(0.15, 0.85, q));
        col = mix(col, uCaramel, caramelMask * 0.78);
        col = mix(col, uCream, creamMask * 0.88);

        // Subtle dark shadows of submerged ice cubes near upper body
        float iceShadow = smoothstep(0.55, 0.85, h) * smoothstep(0.45, 0.7, noise(p * 2.5 + t * 0.3));
        col = mix(col, uDarkCoffee * 0.7, iceShadow * 0.45);

        // Soft studio lighting + rim Fresnel sheen
        vec3 N = normalize(vNormal);
        vec3 V = normalize(vViewPos);
        vec3 L = normalize(vec3(-0.6, 0.7, 0.8));
        float diff = max(dot(N, L), 0.0) * 0.35 + 0.65;
        float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.0);

        col *= diff;
        col += uCaramel * fresnel * 0.32;

        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
}
