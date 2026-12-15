import { ShaderMaterial, TextureLoader, Vector3, Vector4 } from 'three';
import { SITE_CONFIG } from '../../data/teacherContent';

/**
 * Real glass for the five solids. Each is convex, so its faces are a short
 * list of planes and a ray of light can be followed exactly: bent as it goes
 * in, reflected off the inner faces, bent again on the way out, and a little
 * differently for red, green and blue. What it then meets is the orb, Sir's
 * photo behind, or the studio's soft lights.
 */
const MAX_PLANES = 20;

// A solid's faces as planes: the unit normal, and the distance from the centre
function planesOf(geometry) {
  const flat = geometry.index ? geometry.toNonIndexed() : geometry;
  const position = flat.getAttribute('position');
  const a = new Vector3();
  const b = new Vector3();
  const c = new Vector3();
  const planes = [];
  for (let i = 0; i < position.count; i += 3) {
    a.fromBufferAttribute(position, i);
    b.fromBufferAttribute(position, i + 1).sub(a);
    c.fromBufferAttribute(position, i + 2).sub(a);
    const normal = b.cross(c).normalize();
    if (!planes.some((plane) => plane.x * normal.x + plane.y * normal.y + plane.z * normal.z > 0.999)) {
      planes.push(new Vector4(normal.x, normal.y, normal.z, normal.dot(a)));
    }
  }
  if (flat !== geometry) flat.dispose();
  const count = planes.length;
  while (planes.length < MAX_PLANES) planes.push(new Vector4(0, 1, 0, 1e3));
  return { planes, count };
}

// Sir's photo, for the glass to show bent
export function loadPhoto() {
  const texture = new TextureLoader().load(SITE_CONFIG.teacherPhoto.replace(/\.jpe?g$/i, '-cutout.webp'));
  return texture;
}

export function createGlassMaterial(geometry, photo) {
  const { planes, count } = planesOf(geometry);
  return new ShaderMaterial({
    uniforms: {
      uOpacity: { value: 1 },
      uPhoto: { value: photo },
      uPlanes: { value: planes },
      uCount: { value: count },
    },
    vertexShader: /* glsl */ `
      varying vec3 vLocal;
      varying vec3 vEye;
      void main() {
        vLocal = position;
        vEye = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uOpacity;
      uniform sampler2D uPhoto;
      uniform vec4 uPlanes[${MAX_PLANES}];
      uniform int uCount;
      uniform mat4 modelMatrix;
      uniform mat4 projectionMatrix;
      varying vec3 vLocal;
      varying vec3 vEye;

      // The face a point is on, its edges rounded over as cut glass is
      vec3 faceNormal(vec3 p, float edge) {
        vec3 sum = vec3(0.0);
        for (int i = 0; i < ${MAX_PLANES}; i++) {
          if (i >= uCount) break;
          sum += uPlanes[i].xyz * exp((dot(uPlanes[i].xyz, p) - uPlanes[i].w) / edge);
        }
        return normalize(sum);
      }

      float exitDistance(vec3 p, vec3 d) {
        float nearest = 10.0;
        for (int i = 0; i < ${MAX_PLANES}; i++) {
          if (i >= uCount) break;
          float towards = dot(uPlanes[i].xyz, d);
          if (towards > 1e-4) nearest = min(nearest, (uPlanes[i].w - dot(uPlanes[i].xyz, p)) / towards);
        }
        return max(nearest, 0.0);
      }

      // Light arriving from a direction, in linear colour; a = how solid it is
      vec4 surroundings(vec3 from, vec3 d) {
        vec3 light = vec3(0.004, 0.008, 0.016);
        float solid = 0.25;
        // The orb, at the centre of everything
        float along = -dot(from, d);
        float miss = length(from + d * max(along, 0.0));
        if (along > 0.0) {
          float orb = smoothstep(1.02, 0.94, miss);
          light += vec3(0.82, 0.98, 1.0) * orb * 1.5 + vec3(0.1, 0.34, 0.42) * exp(-max(miss - 1.0, 0.0) * 4.2);
          solid = max(solid, orb);
        }
        // Sir, on the plane behind the orb
        if (d.z < -0.04 && miss > 0.96) {
          vec3 hit = from + d * ((-1.6 - from.z) / d.z);
          vec4 clip = projectionMatrix * viewMatrix * vec4(hit, 1.0);
          vec2 uv = clip.xy / clip.w * 0.5 + 0.5;
          if (uv.x > 0.0 && uv.x < 1.0 && uv.y > 0.0 && uv.y < 1.0) {
            vec4 photo = texture2D(uPhoto, uv);
            light += pow(photo.rgb, vec3(2.2)) * photo.a * 1.15;
            solid = max(solid, photo.a);
          }
        }
        // Two soft studio lights and a faint warm one, for the glints
        light += vec3(0.75, 0.92, 1.0) * 2.1 * smoothstep(0.86, 0.97, dot(d, normalize(vec3(-0.5, 0.75, 0.45))));
        light += vec3(0.6, 0.85, 1.0) * 0.7 * smoothstep(0.8, 0.95, dot(d, normalize(vec3(0.9, 0.2, 0.35))));
        light += vec3(1.0, 0.72, 0.42) * 0.45 * smoothstep(0.88, 0.98, dot(d, normalize(vec3(0.3, -0.7, 0.6))));
        return vec4(light, solid);
      }

      vec3 toWorld(vec3 v) { return normalize(mat3(modelMatrix) * v); }

      vec4 through(vec3 p, vec3 view, vec3 normal, float ior) {
        vec3 d = refract(view, normal, 1.0 / ior);
        float travelled = 0.0;
        for (int bounce = 0; bounce < 3; bounce++) {
          float t = exitDistance(p - normal * 0.002, d);
          travelled += t;
          p += d * t;
          vec3 inner = -faceNormal(p, 0.006);
          vec3 leaving = refract(d, inner, ior);
          if (dot(leaving, leaving) > 0.0) { d = leaving; break; }
          d = reflect(d, inner);
        }
        vec4 seen = surroundings((modelMatrix * vec4(p, 1.0)).xyz, toWorld(d));
        // Thick glass takes a little red and green away
        seen.rgb *= exp(-travelled * vec3(0.95, 0.28, 0.2));
        return seen;
      }

      void main() {
        vec3 view = normalize(vLocal - vEye);
        // Rounded by at least a pixel, so thin edges shine instead of breaking up
        float edge = max(0.014, length(fwidth(vLocal)) * 0.9);
        vec3 normal = faceNormal(vLocal, edge);
        float facing = clamp(-dot(view, normal), 0.0, 1.0);
        float mirror = 0.06 + 0.94 * pow(1.0 - facing, 5.0);

        vec4 red = through(vLocal, view, normal, 1.49);
        vec4 green = through(vLocal, view, normal, 1.515);
        vec4 blue = through(vLocal, view, normal, 1.545);
        vec3 inside = vec3(red.r, green.g, blue.b);

        vec3 world = (modelMatrix * vec4(vLocal, 1.0)).xyz;
        vec3 reflected = surroundings(world, toWorld(reflect(view, normal))).rgb;
        vec3 colour = mix(inside, reflected, mirror);

        // The orb's light scatters a little in the faces turned to it, and the
        // bevelled edges catch it
        float lit = max(dot(toWorld(normal), -normalize(world)), 0.0);
        colour += vec3(0.07, 0.24, 0.29) * lit * lit * 0.55;
        float bevel = 1.0 - smoothstep(0.86, 0.998, dot(normal, faceNormal(vLocal, edge * 0.1)));
        colour += vec3(0.4, 0.7, 0.78) * bevel * (0.16 + 0.5 * lit);

        colour = colour / (1.0 + colour * 0.32);
        float alpha = clamp(max(max(green.a, 0.35), dot(colour, vec3(0.6))), 0.0, 1.0);
        gl_FragColor = vec4(pow(colour, vec3(1.0 / 2.2)), alpha * uOpacity);
      }
    `,
    transparent: true,
  });
}
