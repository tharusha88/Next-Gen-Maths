import { AdditiveBlending, ShaderMaterial } from 'three';

/**
 * Materials for the orb scene. Colours are written straight to the screen
 * (no lighting maths from three.js), matched by eye to the photo: a white
 * orb with a cyan rim on a dark teal background.
 */

const WORLD_VERTEX = /* glsl */ `
  varying vec3 vNormalW;
  varying vec3 vWorld;
  varying vec3 vLocal;
  void main() {
    vLocal = position;
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    vNormalW = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

// The orb: light too bright for a camera, white at the centre and cyan where
// it thins towards the rim, with slow currents turning inside it
export function createOrbMaterial() {
  return new ShaderMaterial({
    uniforms: { uTime: { value: 0 } },
    vertexShader: WORLD_VERTEX,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      varying vec3 vNormalW;
      varying vec3 vWorld;
      varying vec3 vLocal;

      float hash(vec3 p) {
        p = fract(p * vec3(0.1031, 0.103, 0.0973));
        p += dot(p, p.yxz + 33.33);
        return fract((p.x + p.y) * p.z);
      }
      float noise(vec3 p) {
        vec3 i = floor(p);
        vec3 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
          mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y),
          f.z);
      }

      void main() {
        vec3 viewDir = normalize(cameraPosition - vWorld);
        float facing = clamp(dot(normalize(vNormalW), viewDir), 0.0, 1.0);
        float rim = pow(1.0 - facing, 2.4);

        vec3 p = normalize(vLocal) * 2.1;
        vec3 drift = vec3(noise(p + uTime * 0.12), noise(p + 7.3 - uTime * 0.1), noise(p + 13.1));
        float currents = noise(p * 1.1 + drift * 1.5) * 0.7 + noise(p * 2.3 + drift * 1.8) * 0.3;

        vec3 colour = mix(vec3(0.975, 1.0, 1.0), vec3(0.5, 0.92, 1.0), rim);
        colour -= vec3(0.15, 0.035, 0.02) * smoothstep(0.25, 0.85, currents) * (0.3 + 0.9 * (1.0 - facing));
        float alpha = smoothstep(0.0, 0.3, facing);
        gl_FragColor = vec4(colour, alpha);
      }
    `,
    transparent: true,
  });
}

// A soft round glow on a square facing the camera, added to what is behind
export function createGlowMaterial(colour = [0.55, 0.93, 1.0]) {
  return new ShaderMaterial({
    uniforms: { uStrength: { value: 1 }, uColour: { value: colour } },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uStrength;
      uniform vec3 uColour;
      varying vec2 vUv;
      void main() {
        float d = length(vUv - 0.5) * 2.0;
        // A tight bloom inside a wide, faint one, like light scattering in a lens
        float glow = (0.72 * pow(max(1.0 - d, 0.0), 2.8) + 0.28 * pow(max(1.0 - d, 0.0), 1.5)) * uStrength;
        gl_FragColor = vec4(uColour * glow, glow);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  });
}
