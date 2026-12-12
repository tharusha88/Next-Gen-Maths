import { AdditiveBlending, FrontSide, LineBasicMaterial, ShaderMaterial } from 'three';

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

// The orb: white at the centre, cyan towards the rim, with a faint globe of
// graph-paper lines (latitude and longitude) turning slowly inside the light
export function createOrbMaterial() {
  return new ShaderMaterial({
    uniforms: { uGlow: { value: 1 } },
    vertexShader: WORLD_VERTEX,
    fragmentShader: /* glsl */ `
      uniform float uGlow;
      varying vec3 vNormalW;
      varying vec3 vWorld;
      varying vec3 vLocal;

      float gridLine(float value, float count) {
        float x = value * count;
        float distanceToLine = abs(fract(x - 0.5) - 0.5) / max(fwidth(x), 1e-4);
        return 1.0 - min(distanceToLine, 1.0);
      }

      void main() {
        vec3 viewDir = normalize(cameraPosition - vWorld);
        float facing = clamp(dot(normalize(vNormalW), viewDir), 0.0, 1.0);
        float rim = pow(1.0 - facing, 2.2);

        vec3 p = normalize(vLocal);
        float latitude = asin(clamp(p.y, -1.0, 1.0)) / 3.14159265;
        float longitude = atan(p.z, p.x) / 6.28318531;
        float grid = max(gridLine(latitude, 8.0), gridLine(longitude, 16.0));

        vec3 colour = mix(vec3(0.97, 1.0, 1.0), vec3(0.42, 0.9, 1.0), rim);
        colour = mix(colour, vec3(0.62, 0.9, 0.98), grid * 0.22 * facing);
        float alpha = 0.15 + 0.85 * smoothstep(0.0, 0.32, facing);
        gl_FragColor = vec4(colour * uGlow, alpha);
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
        float glow = pow(max(1.0 - d, 0.0), 2.4) * uStrength;
        gl_FragColor = vec4(uColour * glow, glow);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  });
}

// The solids' faces: dark teal glass, lit where they face the orb
export function createSolidMaterial() {
  return new ShaderMaterial({
    uniforms: { uOpacity: { value: 1 } },
    vertexShader: WORLD_VERTEX,
    fragmentShader: /* glsl */ `
      uniform float uOpacity;
      varying vec3 vNormalW;
      varying vec3 vWorld;
      varying vec3 vLocal;
      void main() {
        // The orb sits at the centre of the scene
        float lit = max(dot(normalize(vNormalW), normalize(-vWorld)), 0.0);
        vec3 colour = mix(vec3(0.05, 0.24, 0.3), vec3(0.72, 0.97, 1.0), lit);
        gl_FragColor = vec4(colour, (0.34 + 0.5 * lit) * uOpacity);
      }
    `,
    transparent: true,
    depthWrite: false,
    side: FrontSide,
  });
}

export function createEdgeMaterial() {
  return new LineBasicMaterial({
    color: 0xa5f3fc,
    transparent: true,
    opacity: 0.85,
    depthWrite: false,
    blending: AdditiveBlending,
  });
}
