(() => {
  "use strict";

  const NP = 14;
  const MAXR = 6;
  const MAXBR = 9;
  const SUB = 1 / 120;
  const ITER = 3;
  const PEAK_Z = 11;
  const LIFT_H = 14;
  const BEVEL = 3;
  const LABEL_PX = 120;
  const LABEL_H = 256;
  const VENOM_PAD = 150;

  const P = {
    reach: 95,
    awareness: 175,
    maxStrands: 4,
    snapStretch: 1.6,
    maxLen: 155,
    creep: 0.25,
    slither: 1.0,
    whip: 1.0,
    magnet: 1.6,
    thickness: 1.0,
    pull: 1.0,
    gravity: 900
  };

  /* Black + crimson/pink neon bloom */
  const GLOW = {
    primary: [1.0, 0.16, 0.37, 0.42],
    secondary: [1.0, 0.52, 0.7, 0.16]
  };

  const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
  const ease = (e0, e1, x) => {
    const t = clamp((x - e0) / (e1 - e0), 0, 1);
    return t * t * (3 - 2 * t);
  };
  const rand = (a, b) => a + Math.random() * (b - a);
  function spring(o, k, kv, target, w, z, dt) {
    o[kv] += (w * w * (target - o[k]) - 2 * z * w * o[kv]) * dt;
    o[k] += o[kv] * dt;
  }

  function createVenomEngine(host, hit, opts = {}) {
    const reduced = !!opts.reducedMotion;
    const LABEL_CSS = opts.labelSize || 15;
    const HH = opts.halfHeight || 28;
    const SIDE = opts.sidePad || 28;
    let variant = opts.variant || "primary";
    let destroyed = false;

    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    Object.assign(canvas.style, {
      position: "absolute",
      left: "0",
      top: "0",
      transform: "translate(-50%, -50%)",
      pointerEvents: "none",
      display: "block"
    });

    const gl = canvas.getContext("webgl2", {
      antialias: false,
      alpha: true,
      premultipliedAlpha: true,
      depth: false,
      stencil: false,
      powerPreference: "high-performance"
    });
    if (!gl) return null;
    host.appendChild(canvas);

    const FLOATBUF = !!(
      gl.getExtension("EXT_color_buffer_float") || gl.getExtension("EXT_color_buffer_half_float")
    );
    const MAXS = 6;

    const strands = [];
    const ripples = [];
    const cur = { x: -1e4, y: -1e4, cx: -1e4, cy: -1e4, present: false, down: false, mouse: false };
    const btn = {
      cx: 0,
      cy: 0,
      hw: 140,
      hh: HH,
      lbw: 72,
      lbh: 18,
      top: 14,
      sink: 5,
      dome: 1.2,
      lift: 0,
      liftV: 0,
      press: 0,
      pressV: 0,
      pressTarget: 0,
      intro: reduced ? 1 : 0,
      introV: 0
    };
    let CURZ = 25;
    let time = reduced ? 3 : 0;
    let lastSnap = -1;
    let lastSpawn = -1;
    let lastMicro = -1;
    let nextProbe = 2.6;
    let awareNow = 0;
    let labelAmt = 0;
    let labelTarget = 0;
    let labelInkW = 0;
    let LABEL_W = 1024;
    let W = 1;
    let H = 1;
    let DPR = 1;
    let CW = 1;
    let CH = 1;

    const VERT = `#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

    const FRAG_SCENE = `#version 300 es
precision highp float;
precision highp int;
#define MAXS ${MAXS}
#define NP ${NP}
#define MAXR ${MAXR}
#define MAXBR ${MAXBR}
#define K0 2.5
#define K1 6.0
${FLOATBUF ? "" : "#define ENC8 1"}

uniform vec2 uRes;
uniform float uDpr;
uniform vec4 uBtn;
uniform vec4 uBtnZ;
uniform vec4 uBtnZ2;
uniform int uNS;
uniform vec4 uPts[MAXS * NP];
uniform vec4 uBox[MAXS];
uniform vec4 uAnc[MAXS];
uniform vec4 uAncD[MAXS];
uniform int uNBr;
uniform vec4 uBr[MAXBR * 3];
uniform vec4 uRip[MAXR];
uniform float uZTop;

out vec4 outG;

uint gMask[MAXS];
bool gBr[MAXBR];

float smin(float a, float b, float k) {
  float h = max(k - abs(a - b), 0.0) / k;
  return min(a, b) - h * h * k * 0.25;
}

vec2 button2D(vec2 p) {
  vec2 q = p - uBtn.xy;
  float d = length(vec2(max(abs(q.x) - (uBtn.z - uBtn.w), 0.0), q.y)) - uBtn.w;
  if (d > 110.0) return vec2(d, 0.0);
  float inner = clamp(-d / uBtn.w, 0.0, 1.0);
  float disp = uBtnZ.z * (1.0 - (1.0 - inner) * (1.0 - inner));
  float body = smoothstep(1.0, -14.0, d);
  float lift = 0.0;
  for (int i = 0; i < MAXS; i++) {
    if (i >= uNS) break;
    vec4 an = uAnc[i];
    if (an.z <= 0.0) continue;
    vec4 ad = uAncD[i];
    vec2 dp = p - an.xy;
    float al = dot(dp, ad.xy), ac = dp.x * ad.y - dp.y * ad.x;
    float sl = an.w * (1.0 + ad.z), a0 = an.w * ad.z * 0.7;
    lift += an.z * exp(-ac * ac / (2.0 * an.w * an.w) - (al - a0) * (al - a0) / (2.0 * sl * sl));
  }
  for (int i = 0; i < MAXR; i++) {
    vec4 r = uRip[i];
    if (r.w <= 0.0) continue;
    float sg = 12.0 + r.z * 40.0, rd = length(p - r.xy);
    lift += r.w * 0.6 * exp(-rd * rd / (2.0 * sg * sg)) * exp(-r.z * 5.0);
  }
  disp += lift * body;
  return vec2(d, disp);
}

float sdButton(vec2 bd, float z) {
  float hh = 0.5 * (uBtnZ.x + uBtnZ.y), zc = 0.5 * (uBtnZ.x - uBtnZ.y) + uBtnZ2.x;
  float re = min(uBtnZ2.y, hh);
  vec2 w = vec2(bd.x + re, abs(z - zc) - hh + re);
  return min(max(w.x, w.y), 0.0) + length(max(w, 0.0)) - re - bd.y;
}

float sdSeg(vec3 p, vec4 a, vec4 b) {
  vec3 pa = p - a.xyz, ba = b.xyz - a.xyz;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-5), 0.0, 1.0);
  return length(pa - ba * h) - mix(a.w, b.w, h);
}

float map(vec3 p, vec2 bd, out float dB, out float dS) {
  dB = sdButton(bd, p.z);
  float ds = 1e5;
  for (int s = 0; s < MAXS; s++) {
    if (s >= uNS) break;
    uint m = gMask[s];
    if (m == 0u) continue;
    float dd = 1e5;
    for (int j = 0; j < NP - 1; j++) {
      if ((m & (1u << uint(j))) == 0u) continue;
      dd = min(dd, sdSeg(p, uPts[s * NP + j], uPts[s * NP + j + 1]));
    }
    ds = smin(ds, dd, K0);
  }
  for (int b = 0; b < MAXBR; b++) {
    if (b >= uNBr) break;
    if (!gBr[b]) continue;
    vec4 a = uBr[b * 3], m = uBr[b * 3 + 1], c = uBr[b * 3 + 2];
    ds = smin(ds, min(sdSeg(p, a, m), sdSeg(p, m, c)), K0 * 0.6);
  }
  dS = ds;
  return smin(dB, ds, K1);
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uDpr;
  for (int s = 0; s < MAXS; s++) {
    gMask[s] = 0u;
    if (s >= uNS) continue;
    vec4 bb = uBox[s];
    if (p.x < bb.x || p.y < bb.y || p.x > bb.z || p.y > bb.w) continue;
    uint m = 0u;
    for (int j = 0; j < NP - 1; j++) {
      vec4 a = uPts[s * NP + j], b = uPts[s * NP + j + 1];
      vec2 pa = p - a.xy, ba = b.xy - a.xy;
      float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-5), 0.0, 1.0);
      if (length(pa - ba * h) - max(a.w, b.w) < K1 + 2.0) m |= (1u << uint(j));
    }
    gMask[s] = m;
  }
  for (int b = 0; b < MAXBR; b++) {
    gBr[b] = false;
    if (b >= uNBr) continue;
    vec2 lo = min(min(uBr[b * 3].xy, uBr[b * 3 + 1].xy), uBr[b * 3 + 2].xy) - K0 - 3.0;
    vec2 hi = max(max(uBr[b * 3].xy, uBr[b * 3 + 1].xy), uBr[b * 3 + 2].xy) + K0 + 3.0;
    gBr[b] = all(greaterThan(p, lo)) && all(lessThan(p, hi));
  }
  vec2 bd = button2D(p);
  float z = uZTop, minD = 1e5, dB, dS;
  bool hit = false;
  for (int i = 0; i < 40; i++) {
    float d = map(vec3(p, z), bd, dB, dS);
    minD = min(minD, d);
    if (d < 0.02) { hit = true; break; }
    z -= max(d * 0.8, 0.01);
    if (z < 0.0) break;
  }
  if (!hit) {
#ifdef ENC8
    outG = vec4(clamp(minD / 4.0, 0.0, 1.0), 0.0, 0.0, 0.0);
#else
    outG = vec4(minD, 0.0, 0.0, 0.0);
#endif
    return;
  }
  vec3 pos = vec3(p, z);
  const vec2 k = vec2(1.0, -1.0);
  const float e = 0.3;
  float t0, t1;
  vec3 n = k.xyy * map(pos + k.xyy * e, button2D(pos.xy + k.xy * e), t0, t1)
         + k.yyx * map(pos + k.yyx * e, button2D(pos.xy + k.yy * e), t0, t1)
         + k.yxy * map(pos + k.yxy * e, button2D(pos.xy + k.yx * e), t0, t1)
         + k.xxx * map(pos + k.xxx * e, button2D(pos.xy + k.xx * e), t0, t1);
  n = normalize(n);
  float mat = 1.0 + smoothstep(-1.5, 1.5, dB - dS);
#ifdef ENC8
  outG = vec4(n.xy * 0.5 + 0.5, z / 128.0, mat * 0.25);
#else
  outG = vec4(n.xy, z, mat);
#endif
}`;

    const FRAG_SHADE = `#version 300 es
precision highp float;
${FLOATBUF ? "" : "#define ENC8 1"}
uniform sampler2D uG;
uniform sampler2D uLabel;
uniform vec2 uRes;
uniform float uDpr;
uniform float uTime;
uniform vec4 uLabelBox;
uniform vec2 uLabelTx;
uniform float uLabelAmt;
uniform float uLabelLod;
uniform float uZMax;
uniform float uLift;
uniform vec4 uBtnP;
uniform vec2 uWin;
uniform vec4 uGlow;
out vec4 outC;

vec3 KEY;

vec4 dec(vec4 g) {
#ifdef ENC8
  if (g.a < 0.1) return vec4(g.r * 4.0, 0.0, 0.0, 0.0);
  return vec4(g.rg * 2.0 - 1.0, g.b * 128.0, g.a * 4.0);
#else
  return g;
#endif
}
float decH(vec4 g) {
#ifdef ENC8
  return g.b * 128.0;
#else
  return g.b;
#endif
}
vec2 uvOf(vec2 p) { return vec2(p.x * uDpr / uRes.x, 1.0 - p.y * uDpr / uRes.y); }
vec4 gAt(ivec2 c) { return dec(texelFetch(uG, clamp(c, ivec2(0), ivec2(uRes) - 1), 0)); }
float hAt(vec2 p, float lod) { return decH(textureLod(uG, uvOf(p), lod)); }
float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }

float softShadow(vec2 p, float h0) {
  vec2 L2 = normalize(KEY.xy);
  float tanE = KEY.z / length(KEY.xy);
  float res = 1.0, s = 1.0;
  for (int i = 0; i < 28; i++) {
    float zr = h0 + s * tanE;
    if (zr > uZMax) break;
    float hgt = hAt(p + L2 * s, log2(1.0 + s * 0.08 * uDpr));
    res = min(res, (1.5 - 0.7 * uLift) * (zr - hgt) / s);
    if (res < -0.2) break;
    s += 0.8 + s * 0.14;
  }
  res = clamp(res, 0.0, 1.0);
  return res * res * (3.0 - 2.0 * res);
}

float occlusion(vec2 p, float h) {
  vec2 uv = uvOf(p);
  float o = 0.0;
  o += 0.50 * clamp((decH(textureLod(uG, uv, log2(6.0 * uDpr))) - h) / 9.0, 0.0, 1.0);
  o += 0.32 * clamp((decH(textureLod(uG, uv, log2(20.0 * uDpr))) - h) / 26.0, 0.0, 1.0);
  o += 0.26 * clamp((decH(textureLod(uG, uv, log2(60.0 * uDpr))) - h) / 60.0, 0.0, 1.0);
  return clamp(1.0 - o, 0.0, 1.0);
}

float softbox(vec3 R, vec3 c, vec2 size, float edge) {
  float cd = dot(R, c);
  if (cd <= 0.0) return 0.0;
  vec3 t1 = normalize(cross(c, vec3(0.0, 0.0, 1.0)));
  vec3 t2 = cross(t1, c);
  vec2 q = abs(vec2(dot(R, t1), dot(R, t2)) / cd) / size;
  return (1.0 - smoothstep(edge, 1.0, q.x)) * (1.0 - smoothstep(edge, 1.0, q.y)) * (0.85 + 0.15 * (1.0 - q.y));
}

vec3 env(vec3 R) {
  vec2 rd = normalize(R.xy + vec2(1e-5));
  float keySide = 0.5 + 0.5 * dot(rd, normalize(KEY.xy));
  if (R.z < 0.0) return mix(vec3(0.14) * keySide, vec3(0.0015), smoothstep(0.0, -0.22, R.z));
  vec3 c = vec3(0.002);
  c += vec3(1.0, 0.32, 0.55) * 4.5 * softbox(R, normalize(vec3(-0.96, 0.08, 0.2)), vec2(0.75, 0.04), 0.7);
  c += vec3(1.0, 0.55, 0.75) * 4.0 * softbox(R, normalize(vec3(0.95, -0.12, 0.24)), vec2(0.75, 0.04), 0.7);
  c += vec3(1.0) * 4.5 * softbox(R, normalize(vec3(0.45, 0.55, 0.75)), vec2(0.08, 0.08), 0.5);
  float wall = 1.0 - smoothstep(0.0, 0.1, R.z);
  c += vec3(0.32, 0.08, 0.16) * wall * wall * keySide * keySide;
  return c;
}

vec3 shadeLabel(vec2 lu, float sh, float ao) {
  vec2 tx = uLabelTx;
  float mx = textureLod(uLabel, lu + vec2(tx.x, 0.0), uLabelLod).a - textureLod(uLabel, lu - vec2(tx.x, 0.0), uLabelLod).a;
  float my = textureLod(uLabel, lu + vec2(0.0, tx.y), uLabelLod).a - textureLod(uLabel, lu - vec2(0.0, tx.y), uLabelLod).a;
  vec3 N = normalize(vec3(-mx * 1.1, -my * 1.1, 1.0));
  vec3 R = reflect(vec3(0.0, 0.0, -1.0), N);
  vec3 silver = vec3(0.96, 0.92, 0.95);
  float t = clamp((lu.y - 0.32) / 0.36, 0.0, 1.0);
  float grad = t < 0.48 ? mix(1.12, 0.78, smoothstep(0.0, 0.48, t))
                        : mix(0.68, 0.98, smoothstep(0.5, 1.0, t));
  vec3 col = silver * grad * (0.85 + 0.15 * sh);
  col += env(R) * silver * 0.28;
  return col * mix(0.88, 1.0, ao);
}

vec3 shadeGoo(vec2 p, vec4 g) {
  vec3 N = vec3(g.xy, sqrt(max(1e-4, 1.0 - dot(g.xy, g.xy))));
  float strandness = clamp(g.w - 1.0, 0.0, 1.0);
  vec3 V = vec3(0.0, 0.0, 1.0);
  float NdV = clamp(N.z, 0.03, 1.0);
  vec3 R = reflect(-V, N);
  float F = 0.04 + 0.96 * pow(1.0 - NdV, 5.0);
  float sh = softShadow(p, g.z + 0.6);
  float ao = occlusion(p, g.z);
  vec3 dN = vec3(N.xy, 0.0) * 0.07 + vec3(0.012, 0.008, 0.0);
  vec3 spec = vec3(env(normalize(R + dN)).r, env(R).g, env(normalize(R - dN)).b) * F * mix(0.5, 1.0, min(sh, ao));
  vec3 Hh = normalize(KEY + V);
  float NdH = max(dot(N, Hh), 0.0), a2 = 0.0025;
  float D = a2 / (3.14159 * pow(NdH * NdH * (a2 - 1.0) + 1.0, 2.0));
  spec += vec3(1.0, 0.85, 0.92) * D * F * 0.55 * sh;
  float matte = (1.0 - strandness) * 0.88;
  vec3 diff = vec3(0.018, 0.004, 0.009) * (1.8 * max(dot(N, KEY), 0.0) * sh + 0.9 * ao);
  vec3 col = diff + spec * (1.0 - matte * 0.45);
  float bevel = 1.0 - smoothstep(0.3, 0.86, N.z);
  vec2 cq = (p - uBtnP.xy) / uBtnP.zw;
  float glint = pow(0.5 + 0.5 * cos(atan(cq.y, cq.x) - uTime * 0.9), 28.0);
  col += (vec3(1.0, 0.25, 0.45) * 0.55 + vec3(1.0) * glint * 1.1) * bevel * 0.45 * (1.0 - strandness);
  if (uLabelAmt > 0.0) {
    vec2 lu = (p - uLabelBox.xy) / (2.0 * uLabelBox.zw) + 0.5;
    if (lu.x > 0.0 && lu.y > 0.0 && lu.x < 1.0 && lu.y < 1.0) {
      float m = textureLod(uLabel, lu, uLabelLod).a * (1.0 - smoothstep(0.15, 0.5, strandness)) * uLabelAmt;
      if (m > 0.002) col = mix(col, shadeLabel(lu, sh, ao), m);
    }
  }
  return col;
}

float sdPill(vec2 q, vec2 b) { return length(vec2(max(abs(q.x) - (b.x - b.y), 0.0), q.y)) - b.y; }
vec3 aces(vec3 x) { return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }

void main() {
  KEY = normalize(vec3(-0.45, -0.56, 0.74));
  ivec2 c = ivec2(gl_FragCoord.xy);
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uDpr;
  vec4 g = gAt(c);
  vec3 col = vec3(0.0);
  float a = 0.0;
  if (g.w < 0.5) {
    float cov = clamp(0.5 - g.x * uDpr, 0.0, 1.0);
    if (cov > 0.0) {
      vec4 n0 = gAt(c + ivec2(1, 0)), n1 = gAt(c - ivec2(1, 0)), n2 = gAt(c + ivec2(0, 1)), n3 = gAt(c - ivec2(0, 1));
      vec4 gn = n0.w > 0.5 ? n0 : n1.w > 0.5 ? n1 : n2.w > 0.5 ? n2 : n3.w > 0.5 ? n3 : vec4(0.0);
      col = gn.w > 0.5 ? shadeGoo(p, gn) : vec3(0.015);
      a = cov;
    }
  } else {
    col = shadeGoo(p, g);
    a = 1.0;
  }
  col = pow(aces(col * 0.95), vec3(1.0 / 2.2));
  col += (hash12(gl_FragCoord.xy + fract(uTime) * 61.0) - 0.5) / 255.0;
  float gd = max(sdPill(p - uBtnP.xy, uBtnP.zw), 0.0);
  float ga = uGlow.a * (exp(-gd / 14.0) * 0.7 + exp(-gd / 46.0) * 0.3);
  vec3 outRgb = col * a + uGlow.rgb * ga * (1.0 - a);
  float outA = a + ga * (1.0 - a);
  outC = vec4(outRgb, outA);
}`;

    const FRAG_FXAA = `#version 300 es
precision highp float;
uniform sampler2D uC;
uniform vec2 uRes;
out vec4 outC;
float luma(vec4 c) { return dot(c.rgb, vec3(0.299, 0.587, 0.114)) + c.a * 0.5; }
void main() {
  vec2 px = 1.0 / uRes, uv = gl_FragCoord.xy * px;
  vec4 cM = texture(uC, uv);
  float lNW = luma(texture(uC, uv + vec2(-1.0, -1.0) * px)), lNE = luma(texture(uC, uv + vec2(1.0, -1.0) * px));
  float lSW = luma(texture(uC, uv + vec2(-1.0, 1.0) * px)), lSE = luma(texture(uC, uv + vec2(1.0, 1.0) * px));
  float lM = luma(cM);
  float lMin = min(lM, min(min(lNW, lNE), min(lSW, lSE))), lMax = max(lM, max(max(lNW, lNE), max(lSW, lSE)));
  if (lMax - lMin < max(0.03, lMax * 0.08)) { outC = cM; return; }
  vec2 dir = vec2(-((lNW + lNE) - (lSW + lSE)), (lNW + lSW) - (lNE + lSE));
  float reduce = max((lNW + lNE + lSW + lSE) * 0.03125, 1.0 / 128.0);
  dir = clamp(dir / (min(abs(dir.x), abs(dir.y)) + reduce), -8.0, 8.0) * px;
  vec4 A = 0.5 * (texture(uC, uv - dir / 6.0) + texture(uC, uv + dir / 6.0));
  vec4 B = A * 0.5 + 0.25 * (texture(uC, uv - dir * 0.5) + texture(uC, uv + dir * 0.5));
  float lB = luma(B);
  outC = (lB < lMin || lB > lMax) ? A : B;
}`;

    function compile(type, src) {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src.trim());
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh));
      return sh;
    }

    function program(fs, names) {
      const prog = gl.createProgram();
      gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
      gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fs));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
      const u = {};
      for (const n of names) u[n] = gl.getUniformLocation(prog, n);
      return { prog, u };
    }

    let p1, p2, p3;
    try {
      p1 = program(FRAG_SCENE, ["uRes", "uDpr", "uBtn", "uBtnZ", "uBtnZ2", "uNS", "uPts", "uBox", "uAnc", "uAncD", "uNBr", "uBr", "uRip", "uZTop"]);
      p2 = program(FRAG_SHADE, ["uG", "uLabel", "uRes", "uDpr", "uTime", "uLabelBox", "uLabelTx", "uLabelAmt", "uLabelLod", "uZMax", "uLift", "uBtnP", "uWin", "uGlow"]);
      p3 = program(FRAG_FXAA, ["uC", "uRes"]);
    } catch {
      host.removeChild(canvas);
      return null;
    }

    const vao = gl.createVertexArray();
    let gTex = null;
    let cTex = null;
    const fbo = gl.createFramebuffer();
    const cFbo = gl.createFramebuffer();

    function makeBuffers() {
      if (gTex) gl.deleteTexture(gTex);
      gTex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, gTex);
      const levels = Math.floor(Math.log2(Math.max(W, H))) + 1;
      gl.texStorage2D(gl.TEXTURE_2D, levels, FLOATBUF ? gl.RGBA16F : gl.RGBA8, W, H);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, gTex, 0);

      if (cTex) gl.deleteTexture(cTex);
      cTex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, cTex);
      gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, W, H);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.bindFramebuffer(gl.FRAMEBUFFER, cFbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, cTex, 0);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    }

    const labelCanvas = document.createElement("canvas");
    const lctx = labelCanvas.getContext("2d");
    const labelTex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, labelTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
    labelCanvas.width = LABEL_W;
    labelCanvas.height = LABEL_H;
    let labelText = "";

    function drawLabel() {
      const font = `700 ${LABEL_PX}px "General Sans", system-ui, sans-serif`;
      lctx.font = font;
      const m0 = lctx.measureText(labelText);
      const ink = m0.actualBoundingBoxLeft + m0.actualBoundingBoxRight;
      LABEL_W = clamp(Math.ceil((ink + 80) / 16) * 16, 512, 4096);
      labelCanvas.width = LABEL_W;
      labelCanvas.height = LABEL_H;
      lctx.font = font;
      lctx.fillStyle = "white";
      lctx.textAlign = "center";
      lctx.textBaseline = "alphabetic";
      const m = lctx.measureText(labelText);
      lctx.fillText(labelText, LABEL_W / 2, LABEL_H / 2 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2);
      labelInkW = ink;
      gl.bindTexture(gl.TEXTURE_2D, labelTex);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, labelCanvas);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      layout();
    }

    async function setLabel(text) {
      labelText = text;
      labelInkW = 0;
      layout();
      try {
        await Promise.race([
          document.fonts.load(`700 ${LABEL_PX}px "General Sans"`, text),
          new Promise((r) => setTimeout(r, 1200))
        ]);
      } catch {}
      if (destroyed) return;
      drawLabel();
      labelAmt = 0;
      labelTarget = 1;
      document.fonts.ready.then(() => {
        if (!destroyed) drawLabel();
      });
    }

    function geo() {
      const e = btn.intro;
      const pr = btn.press;
      return {
        cx: btn.cx,
        cy: btn.cy,
        hw: btn.hh * 0.5 + (btn.hw - btn.hh * 0.5) * e + 2.5 * pr,
        hh: btn.hh * (0.55 + 0.45 * e) + 1 * pr,
        top: Math.max(1, btn.top * e * (1 - 0.3 * pr))
      };
    }

    function pillEdge(x, y, g, inset = 0) {
      const a = g.hw - g.hh;
      const ax = clamp(x - g.cx, -a, a);
      let dx = x - g.cx - ax;
      let dy = y - g.cy;
      let L = Math.hypot(dx, dy);
      if (L < 1e-3) {
        dx = 0;
        dy = -1;
        L = 1e-3;
      } else {
        dx /= L;
        dy /= L;
      }
      const R = g.hh - inset;
      return { x: g.cx + ax + dx * R, y: g.cy + dy * R, nx: dx, ny: dy, d: L - g.hh };
    }

    function anchorFor(px, py, lat, g) {
      const e = pillEdge(px, py, g);
      return pillEdge(e.x - e.ny * lat - e.nx * 4, e.y + e.nx * lat - e.ny * 4, g, 10);
    }

    function addRipple(x, y, amp) {
      if (reduced) return;
      ripples.push({ x, y, age: 0, amp });
      if (ripples.length > MAXR) ripples.shift();
    }

    function layout() {
      const sc = LABEL_CSS / LABEL_PX;
      const est = Math.max(60, labelText.length * 0.62 * LABEL_PX);
      btn.hh = HH;
      btn.hw = ((labelInkW || est) * sc) / 2 + SIDE;
      btn.lbw = (LABEL_W * sc) / 2;
      btn.lbh = (LABEL_H * sc) / 2;
      CW = 2 * Math.ceil(btn.hw + VENOM_PAD);
      CH = 2 * Math.ceil(btn.hh + VENOM_PAD);
      btn.cx = CW / 2;
      btn.cy = CH / 2;
      canvas.style.width = CW + "px";
      canvas.style.height = CH + "px";
      resizeGL();
      opts.onLayout && opts.onLayout(btn.hw * 2, btn.hh * 2);
    }

    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    function resizeGL() {
      const dpr = Math.min(window.devicePixelRatio || 1, isCoarse ? 1.0 : 1.25);
      const nw = Math.max(1, Math.round(CW * dpr));
      const nh = Math.max(1, Math.round(CH * dpr));
      DPR = nw / CW;
      if (nw === W && nh === H && gTex) return;
      W = nw;
      H = nh;
      canvas.width = W;
      canvas.height = H;
      makeBuffers();
    }

    function newStrand(kind, g, ax, ay) {
      const s = {
        kind,
        state: "grow",
        pin: "anchor",
        lx: (ax - g.cx) / g.hw,
        ly: (ay - g.cy) / g.hh,
        pos: new Float32Array(NP * 3),
        prev: new Float32Array(NP * 3),
        rad: new Float32Array(NP).fill(2),
        u: 0,
        ud: 0,
        uKick: true,
        rest: 1,
        vol: 0,
        stretch: 1,
        pinch: 0,
        len: 0,
        neckS: rand(0.42, 0.62),
        side: Math.random() < 0.5 ? -1 : 1,
        wig: rand(0.5, 1.2),
        phase: rand(0, 100),
        snapMul: rand(0.85, 1.15),
        lenMul: rand(0.88, 1.12),
        lat: 0,
        life: 0,
        ttl: 0,
        probe: null,
        mound: 0,
        dead: false,
        retract: 0,
        elong: 0,
        dirX: 0,
        dirY: -1
      };
      const z = Math.max(2, g.top - 4) + btn.lift * LIFT_H;
      const e = pillEdge(ax, ay, g);
      for (let i = 0; i < NP; i++) {
        const o = i * 3;
        s.pos[o] = s.prev[o] = ax + e.nx * i * 0.4;
        s.pos[o + 1] = s.prev[o + 1] = ay + e.ny * i * 0.4;
        s.pos[o + 2] = s.prev[o + 2] = z;
      }
      return s;
    }

    function spawnReach(g) {
      if (strands.length >= MAXS - 1) return;
      const k = strands.filter((s) => s.kind === "reach" && s.pin === "anchor" && s.state !== "recoil").length;
      const lat = [0, 30, -30, 58, -58, 82, -82][k % 7] + rand(-6, 6);
      const a = anchorFor(cur.x, cur.y, lat, g);
      const s = newStrand("reach", g, a.x, a.y);
      s.lat = lat;
      s.vol = Math.PI * 1.25 * 1.25 * 170;
      strands.push(s);
    }

    function spawnMicro(g) {
      if (strands.length >= MAXS - 6) return;
      const lat = rand(-1, 1) * 75;
      const a = anchorFor(cur.x, cur.y, lat, g);
      const s = newStrand("micro", g, a.x, a.y);
      s.lat = lat;
      s.probe = { len: rand(0.5, 1.2), z: rand(1, 5), ph: rand(0, 6.28) };
      s.ttl = rand(0.7, 1.9);
      s.vol = Math.PI * 0.55 * 0.55 * 40;
      strands.push(s);
    }

    function outlineAt(t, g) {
      const a = g.hw - g.hh;
      const straight = 2 * a;
      const cap = Math.PI * g.hh;
      const per = 2 * straight + 2 * cap;
      let s = (((t % 1) + 1) % 1) * per;
      if (s < straight) return pillEdge(g.cx - a + s, g.cy - g.hh - 1, g);
      s -= straight;
      if (s < cap) {
        const th = -Math.PI / 2 + s / g.hh;
        return pillEdge(g.cx + a + Math.cos(th) * g.hh * 2, g.cy + Math.sin(th) * g.hh * 2, g);
      }
      s -= cap;
      if (s < straight) return pillEdge(g.cx + a - s, g.cy + g.hh + 1, g);
      s -= straight;
      const th = Math.PI / 2 + s / g.hh;
      return pillEdge(g.cx - a + Math.cos(th) * g.hh * 2, g.cy + Math.sin(th) * g.hh * 2, g);
    }

    let lastProbeT = Math.random();
    function spawnProbe(g) {
      const dir = Math.random() < 0.5 ? -1 : 1;
      const n = Math.random() < 0.5 ? 2 : 3;
      const t = lastProbeT + rand(0.25, 0.75);
      lastProbeT = t;
      const base = outlineAt(t, g);
      for (let i = 0; i < n && strands.length < MAXS - 2; i++) {
        const lat = (i - (n - 1) / 2) * 13 + rand(-3, 3);
        const a = pillEdge(base.x - base.ny * lat, base.y + base.nx * lat, g, 8);
        const s = newStrand("probe", g, a.x, a.y);
        s.probe = { nx: a.nx, ny: a.ny, dist: rand(11, 20), z: rand(2, 6), dir, delay: i * 0.07 };
        s.ttl = rand(0.8, 1.0);
        s.vol = Math.PI * 0.8 * 0.8 * 40;
        strands.push(s);
      }
    }

    const cum = new Float32Array(NP);
    const tmpP = new Float32Array(NP * 3);
    const tmpV = new Float32Array(NP * 3);
    function truncate(s, Lnew) {
      const pos = s.pos;
      const prev = s.prev;
      cum[0] = 0;
      for (let i = 1; i < NP; i++) {
        const a = (i - 1) * 3;
        const b = i * 3;
        cum[i] = cum[i - 1] + Math.hypot(pos[b] - pos[a], pos[b + 1] - pos[a + 1], pos[b + 2] - pos[a + 2]);
      }
      if (cum[NP - 1] < 1e-3 || Lnew >= cum[NP - 1]) return;
      let k = 0;
      for (let j = 0; j < NP; j++) {
        const target = (Lnew * j) / (NP - 1);
        while (k < NP - 2 && cum[k + 1] < target) k++;
        const t = clamp((target - cum[k]) / Math.max(cum[k + 1] - cum[k], 1e-6), 0, 1);
        for (let c = 0; c < 3; c++) {
          tmpP[j * 3 + c] = pos[k * 3 + c] * (1 - t) + pos[(k + 1) * 3 + c] * t;
          tmpV[j * 3 + c] = prev[k * 3 + c] * (1 - t) + prev[(k + 1) * 3 + c] * t;
        }
      }
      pos.set(tmpP);
      prev.set(tmpV);
    }

    function resample(src, a, b) {
      const out = new Float32Array(NP * 3);
      for (let j = 0; j < NP; j++) {
        const f = a + ((b - a) * j) / (NP - 1);
        const i0 = clamp(Math.floor(f), 0, NP - 2);
        const t = f - i0;
        for (let c = 0; c < 3; c++) out[j * 3 + c] = src[i0 * 3 + c] * (1 - t) + src[(i0 + 1) * 3 + c] * t;
      }
      return out;
    }

    function split(s, g) {
      const k = s.neckS * (NP - 1);
      const base = {
        ...s,
        kind: "piece",
        state: "recoil",
        pin: "anchor",
        pinch: 0,
        pos: resample(s.pos, 0, k),
        prev: resample(s.prev, 0, k),
        rad: new Float32Array(NP),
        vol: s.vol * s.neckS
      };
      const tip = {
        ...s,
        kind: "piece",
        state: "recoil",
        pin: "cursor",
        pinch: 0,
        mound: 0,
        pos: resample(s.pos, NP - 1, k),
        prev: resample(s.prev, NP - 1, k),
        rad: new Float32Array(NP),
        vol: s.vol * (1 - s.neckS)
      };
      base.len = s.len * s.neckS;
      base.rest = base.len / (NP - 1);
      tip.len = s.len * (1 - s.neckS);
      tip.rest = tip.len / (NP - 1);
      base.retract = tip.retract = 0;
      const idx = strands.indexOf(s);
      strands[idx] = base;
      if (strands.length < MAXS) strands.push(tip);
      addRipple(g.cx + s.lx * g.hw, g.cy + s.ly * g.hh, 0.8);
      lastSnap = time;
    }

    function releaseAll(absorb) {
      for (const s of strands) {
        if (s.kind === "reach" && (s.state === "grow" || s.state === "attached")) {
          if (absorb || s.state === "grow") {
            s.state = "recoil";
            s.kind = "piece";
          } else if (!s.pinch) s.pinch = 1e-4;
        }
      }
    }

    function stepStrand(s, dt, g) {
      s.life += dt;
      const R =
        s.pin === "anchor"
          ? [g.cx + s.lx * g.hw, g.cy + s.ly * g.hh, Math.max(2, g.top - 4) + btn.lift * LIFT_H]
          : [cur.x, cur.y, CURZ];

      let T = null;
      if (s.kind === "reach" && (s.state === "grow" || s.state === "attached")) {
        const a = anchorFor(cur.x, cur.y, s.lat, g);
        const rate = 2.8 * (0.2 + 0.8 * awareNow) * Math.min(dt, 0.05);
        s.lx += ((a.x - g.cx) / g.hw - s.lx) * rate;
        s.ly += ((a.y - g.cy) / g.hh - s.ly) * rate;
        R[0] = g.cx + s.lx * g.hw;
        R[1] = g.cy + s.ly * g.hh;
        T = [cur.x, cur.y, CURZ];
      } else if (s.kind === "micro") {
        const a = anchorFor(cur.x, cur.y, s.lat, g);
        R[0] = a.x;
        R[1] = a.y;
        const p = s.probe;
        const e = pillEdge(R[0], R[1], g);
        const reach = (16 + 18 * awareNow) * p.len * Math.sin(Math.PI * clamp(s.life / s.ttl, 0, 1));
        T = [R[0] + e.nx * reach, R[1] + e.ny * reach, p.z + Math.sin(time * 5 + p.ph) * 2];
        if (s.life >= s.ttl) {
          s.dead = true;
          return;
        }
      } else if (s.kind === "probe") {
        const p = s.probe;
        const lf = s.life - p.delay;
        if (lf <= 0) {
          s.rest = 0.01;
          s.mound = 0;
        } else {
          const u = clamp(lf / s.ttl, 0, 1);
          const env = Math.sin(Math.PI * Math.pow(u, 0.72));
          const sweep = (u - 0.35) * p.dir * 26;
          T = [R[0] + p.nx * p.dist * env - p.ny * sweep, R[1] + p.ny * p.dist * env + p.nx * sweep, p.z * env + 2];
          if (u >= 1) {
            s.dead = true;
            return;
          }
        }
      }

      if (T) {
        const dx = T[0] - R[0];
        const dy = T[1] - R[1];
        const dz = T[2] - R[2];
        const D = Math.hypot(dx, dy, dz);
        s.dirX = D > 1e-3 ? dx / D : 0;
        s.dirY = D > 1e-3 ? dy / D : -1;
        if (s.kind === "reach" && s.state === "grow") {
          const rush = 1 - Math.exp(-Math.max(0, 1 - D / P.reach) * 2.5);
          const lunge = 1.6 * P.whip * rush * (1 + 2.4 * s.u);
          s.u = Math.min(1, s.u + (2.6 * P.creep * (1 + 1.5 * rush) + lunge) * dt);
          if (s.u >= 0.995) {
            s.u = 1;
            s.state = "attached";
          }
          const e = ease(0, 1, s.u);
          s.rest = Math.max(0.5, (D * e) / (NP - 1));
        } else if (s.kind === "reach") {
          s.rest = Math.max(0.5, D / (NP - 1));
        } else {
          s.rest = Math.max(0.4, (D * 0.95) / (NP - 1));
        }
        s.stretch = D / Math.max(1, P.reach);
        s.mound =
          s.kind === "reach"
            ? s.state === "grow"
              ? ease(0, 0.4, s.u) * 3.2
              : 3.2 + 2.4 * Math.max(0, s.stretch - 1)
            : s.kind === "probe"
              ? 1.8 * Math.sin(Math.PI * clamp((s.life - s.probe.delay) / s.ttl, 0, 1))
              : 0.9;
      } else {
        const L0 = s.len;
        const speed = 320 + 420 * s.retract;
        s.len = Math.max(0, s.len - speed * dt);
        s.retract = Math.min(1, s.retract + dt * 2.5);
        if (s.len < 2) {
          s.dead = true;
          return;
        }
        if (s.len < L0) truncate(s, s.len);
        s.rest = s.len / (NP - 1);
        s.stretch = 0.8;
        s.mound = 1.2 * Math.min(1, s.len / 40);
      }

      const pos = s.pos;
      const prev = s.prev;
      let total = 0;
      for (let i = 1; i < NP; i++) {
        const a = (i - 1) * 3;
        const b = i * 3;
        total += Math.hypot(pos[b] - pos[a], pos[b + 1] - pos[a + 1], pos[b + 2] - pos[a + 2]);
      }
      if (T) s.len = total;
      const maxL = P.maxLen * s.lenMul * (1 + 0.12 * s.snapMul);
      if (s.kind === "reach" && s.state === "attached" && !s.pinch && (total > maxL || s.stretch > P.snapStretch * s.snapMul)) {
        s.pinch = 1e-4;
      }
      if (s.pinch > 0) {
        s.pinch = Math.min(1, s.pinch + dt / 0.14);
        if (s.pinch >= 1) {
          split(s, g);
          return;
        }
      }

      const drag = Math.exp(-3.8 * dt);
      const pinTip = T && (s.kind !== "reach" || s.state === "attached" || s.u > 0.05);
      const tx = T ? R[0] + (T[0] - R[0]) * (s.kind === "reach" && s.state === "grow" ? ease(0, 1, s.u) : 1) : 0;
      const ty = T ? R[1] + (T[1] - R[1]) * (s.kind === "reach" && s.state === "grow" ? ease(0, 1, s.u) : 1) : 0;
      const tz = T ? R[2] + (T[2] - R[2]) * (s.kind === "reach" && s.state === "grow" ? ease(0, 1, s.u) : 1) : 0;

      for (let i = 1; i < NP; i++) {
        if (pinTip && i === NP - 1) continue;
        const o = i * 3;
        const f = i / (NP - 1);
        let vx = (pos[o] - prev[o]) * drag;
        let vy = (pos[o + 1] - prev[o + 1]) * drag;
        let vz = (pos[o + 2] - prev[o + 2]) * drag;
        if (T && s.kind === "reach") {
          const w = Math.sin(f * Math.PI) * P.slither * s.wig * Math.max(0, 1.3 - s.stretch);
          const a = time * 4.2 + f * 6.0 + s.phase;
          vx += (-s.dirY * Math.sin(a) * w * 14) * dt * dt * 60;
          vy += (s.dirX * Math.sin(a) * w * 14) * dt * dt * 60;
        }
        prev[o] = pos[o];
        prev[o + 1] = pos[o + 1];
        prev[o + 2] = pos[o + 2];
        pos[o] += vx;
        pos[o + 1] += vy;
        pos[o + 2] += vz - P.gravity * dt * dt * (T ? 0.14 : 0.35);
      }

      for (let it = 0; it < ITER; it++) {
        pos[0] = R[0];
        pos[1] = R[1];
        pos[2] = R[2];
        if (pinTip) {
          const o = (NP - 1) * 3;
          pos[o] = tx;
          pos[o + 1] = ty;
          pos[o + 2] = tz;
        }
        for (let i = 0; i < NP - 1; i++) {
          const a = i * 3;
          const b = (i + 1) * 3;
          const dx = pos[b] - pos[a];
          const dy = pos[b + 1] - pos[a + 1];
          const dz = pos[b + 2] - pos[a + 2];
          const d = Math.hypot(dx, dy, dz) || 1e-4;
          const diff = (d - s.rest) / d;
          const w0 = i === 0 ? 0 : 1;
          const w1 = pinTip && i + 1 === NP - 1 ? 0 : 1;
          const w = w0 + w1;
          if (!w) continue;
          const corr = diff / w;
          if (w0) {
            pos[a] += dx * corr * w0;
            pos[a + 1] += dy * corr * w0;
            pos[a + 2] += dz * corr * w0;
          }
          if (w1) {
            pos[b] -= dx * corr * w1;
            pos[b + 1] -= dy * corr * w1;
            pos[b + 2] -= dz * corr * w1;
          }
        }
        for (let i = 1; i < NP; i++) {
          const o = i * 3;
          if (pos[o + 2] < 0.7) pos[o + 2] = 0.7;
        }
      }

      const len = Math.max(8, total);
      const rAvg = Math.sqrt(s.vol / (Math.PI * len));
      const baseR = clamp(rAvg * (1.2 + 0.6 * (1 - clamp(s.stretch, 0.3, 1.8))) * P.thickness, 0.45, 3.0);
      const flare = s.kind === "reach" ? 1.5 : 0.7;
      for (let i = 0; i < NP; i++) {
        const f = i / (NP - 1);
        let r = baseR * (1 + flare * Math.pow(1 - f, 2.2) + (T ? 0.45 * Math.pow(f, 3) : -0.35 * f));
        if (s.pinch > 0) {
          const gN = Math.exp(-Math.pow((f - s.pinch * 0.1 - s.neckS) / 0.13, 2));
          r *= 1 - 0.92 * s.pinch * gN;
        }
        s.rad[i] = Math.max(0.22, r);
      }
    }

    const ptsBuf = new Float32Array(MAXS * NP * 4);
    const boxBuf = new Float32Array(MAXS * 4);
    const ancBuf = new Float32Array(MAXS * 4);
    const ancDBuf = new Float32Array(MAXS * 4);
    const brBuf = new Float32Array(MAXBR * 3 * 4);
    const ripBuf = new Float32Array(MAXR * 4);

    let scrollCheck = 0;
    const draw = () => {
      const g = geo();
      if (cur.present) {
        const r = getHitRect();
        cur.x = g.cx + (cur.cx - (r.left + r.width / 2));
        cur.y = g.cy + (cur.cy - (r.top + r.height / 2));
      }

      const nS = Math.min(strands.length, MAXS);
      let zMax = g.top + btn.lift * LIFT_H + 3;
      for (let s = 0; s < nS; s++) {
        const st = strands[s];
        const pos = st.pos;
        const rad = st.rad;
        let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
        for (let j = 0; j < NP; j++) {
          const o = j * 3;
          const x = pos[o], y = pos[o + 1], z = pos[o + 2], r = rad[j];
          const k = (s * NP + j) * 4;
          ptsBuf[k] = x;
          ptsBuf[k + 1] = y;
          ptsBuf[k + 2] = z;
          ptsBuf[k + 3] = r;
          x0 = Math.min(x0, x - r);
          y0 = Math.min(y0, y - r);
          x1 = Math.max(x1, x + r);
          y1 = Math.max(y1, y + r);
          if (z + r > zMax) zMax = z + r;
        }
        const pad = 10;
        boxBuf[s * 4] = x0 - pad;
        boxBuf[s * 4 + 1] = y0 - pad;
        boxBuf[s * 4 + 2] = x1 + pad;
        boxBuf[s * 4 + 3] = y1 + pad;
        const ax = g.cx + st.lx * g.hw;
        const ay = g.cy + st.ly * g.hh;
        const ar = st.rad[0] * 1.3 + 4;
        const elong = st.mound > 0 ? Math.min(st.stretch, 1.5) * 0.7 : 0;
        ancBuf[s * 4] = ax;
        ancBuf[s * 4 + 1] = ay;
        ancBuf[s * 4 + 2] = st.mound;
        ancBuf[s * 4 + 3] = ar;
        ancDBuf[s * 4] = st.dirX;
        ancDBuf[s * 4 + 1] = st.dirY;
        ancDBuf[s * 4 + 2] = elong;
      }

      ripBuf.fill(0);
      for (let i = 0; i < ripples.length && i < MAXR; i++) {
        const r = ripples[i];
        ripBuf[i * 4] = r.x;
        ripBuf[i * 4 + 1] = r.y;
        ripBuf[i * 4 + 2] = r.age;
        ripBuf[i * 4 + 3] = r.amp;
      }

      gl.bindVertexArray(vao);
      gl.viewport(0, 0, W, H);
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.useProgram(p1.prog);
      gl.uniform2f(p1.u.uRes, W, H);
      gl.uniform1f(p1.u.uDpr, DPR);
      gl.uniform4f(p1.u.uBtn, g.cx, g.cy, g.hw, g.hh);
      gl.uniform4f(p1.u.uBtnZ, g.top, btn.sink, btn.dome, 0);
      gl.uniform4f(p1.u.uBtnZ2, btn.lift * LIFT_H, BEVEL, 0, 0);
      gl.uniform1i(p1.u.uNS, nS);
      if (nS) {
        gl.uniform4fv(p1.u.uPts, ptsBuf);
        gl.uniform4fv(p1.u.uBox, boxBuf);
        gl.uniform4fv(p1.u.uAnc, ancBuf);
        gl.uniform4fv(p1.u.uAncD, ancDBuf);
      }
      gl.uniform1i(p1.u.uNBr, 0);
      gl.uniform4fv(p1.u.uRip, ripBuf);
      gl.uniform1f(p1.u.uZTop, zMax + 4);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      gl.bindTexture(gl.TEXTURE_2D, gTex);
      gl.generateMipmap(gl.TEXTURE_2D);

      gl.bindFramebuffer(gl.FRAMEBUFFER, cFbo);
      gl.useProgram(p2.prog);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, gTex);
      gl.uniform1i(p2.u.uG, 0);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, labelTex);
      gl.uniform1i(p2.u.uLabel, 1);
      gl.uniform2f(p2.u.uRes, W, H);
      gl.uniform1f(p2.u.uDpr, DPR);
      gl.uniform1f(p2.u.uTime, time);
      const lsc = 1 - 0.04 * btn.press + 0.03 * btn.lift;
      gl.uniform4f(p2.u.uLabelBox, g.cx, g.cy, btn.lbw * lsc, btn.lbh * lsc);
      gl.uniform2f(p2.u.uLabelTx, 1 / LABEL_W, 1 / LABEL_H);
      gl.uniform1f(p2.u.uLabelAmt, labelAmt * Math.min(1, btn.intro * 1.4));
      gl.uniform1f(p2.u.uLabelLod, Math.max(0, Math.log2(LABEL_PX / (LABEL_CSS * DPR))));
      gl.uniform1f(p2.u.uZMax, zMax + 4);
      gl.uniform1f(p2.u.uLift, btn.lift);
      gl.uniform4f(p2.u.uBtnP, g.cx, g.cy, g.hw, g.hh);
      gl.uniform2f(p2.u.uWin, 0.06 * Math.sin(time * 0.45), 0.72);
      const gv = GLOW[variant] || GLOW.primary;
      gl.uniform4f(p2.u.uGlow, gv[0], gv[1], gv[2], gv[3] * btn.intro);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.useProgram(p3.prog);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, cTex);
      gl.uniform1i(p3.u.uC, 0);
      gl.uniform2f(p3.u.uRes, W, H);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    let raf = 0;
    let last = 0;
    let acc = 0;
    let settled = false;
    let inView = true;
    let cachedHitRect = null;
    let rectDirty = true;

    const getHitRect = () => {
      if (!cachedHitRect || rectDirty) {
        cachedHitRect = hit.getBoundingClientRect();
        rectDirty = false;
      }
      return cachedHitRect;
    };

    const wake = () => {
      if (destroyed || raf || !inView || document.hidden) return;
      last = 0;
      raf = requestAnimationFrame(frame);
    };

    let io = null;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(
        ([entry]) => {
          inView = entry.isIntersecting;
          if (inView) {
            rectDirty = true;
            wake();
          }
        },
        { rootMargin: "160px" }
      );
      io.observe(hit);
    }
    const onVisibility = () => {
      if (!document.hidden && inView) wake();
    };
    const onScrollMark = () => {
      if (inView) rectDirty = true;
    };
    const onResizeMark = () => {
      rectDirty = true;
      layout();
    };
    document.addEventListener("visibilitychange", onVisibility);

    const onMove = (e) => {
      cur.cx = e.clientX;
      cur.cy = e.clientY;
      cur.present = true;
      cur.mouse = e.pointerType === "mouse";
      if (!cur.mouse || !inView) return;
      const g = geo();
      const r = getHitRect();
      cur.x = g.cx + (cur.cx - (r.left + r.width / 2));
      cur.y = g.cy + (cur.cy - (r.top + r.height / 2));
      const d = pillEdge(cur.x, cur.y, g).d;
      if (d < P.reach && Math.hypot(e.movementX || 0, e.movementY || 0) > 6 && time - lastMicro > 0.1) {
        spawnMicro(g);
        lastMicro = time;
      }
    };
    const onDown = (e) => {
      if (e.target !== hit && !hit.contains(e.target)) return;
      rectDirty = true;
      cur.cx = e.clientX;
      cur.cy = e.clientY;
      cur.present = true;
      cur.down = true;
      btn.pressTarget = 1;
      const g = geo();
      const r = getHitRect();
      addRipple(g.cx + (e.clientX - (r.left + r.width / 2)), g.cy + (e.clientY - (r.top + r.height / 2)), 1.0);
    };
    const onUp = () => {
      cur.down = false;
      btn.pressTarget = 0;
    };
    const onLeave = () => {
      cur.present = false;
      cur.down = false;
      btn.pressTarget = 0;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("scroll", onScrollMark, { passive: true });
    window.addEventListener("resize", onResizeMark);

    const frame = (now) => {
      raf = 0;
      if (destroyed || document.hidden || !inView) {
        last = now;
        return;
      }
      if (!last) last = now;
      const rawDt = (now - last) / 1000;
      const isIdle =
        !cur.down &&
        awareNow < 0.02 &&
        btn.intro >= 1 &&
        strands.length === 0 &&
        ripples.length === 0 &&
        Math.abs(btn.lift) < 0.01 &&
        Math.abs(btn.press) < 0.01 &&
        Math.abs(labelAmt - labelTarget) < 0.01;
      if (isIdle && rawDt < 0.06) {
        raf = requestAnimationFrame(frame);
        return;
      }
      const dt = Math.min(0.05, rawDt);
      last = now;

      if (reduced) {
        btn.intro = 1;
        labelAmt = 1;
        if (!settled) {
          draw();
          settled = true;
        }
        return;
      }

      time += dt;
      if (btn.intro < 1) {
        spring(btn, "intro", "introV", 1, 8, 0.72, dt);
        if (Math.abs(1 - btn.intro) < 0.002 && Math.abs(btn.introV) < 0.01) {
          btn.intro = 1;
          btn.introV = 0;
        }
      }
      labelAmt += (labelTarget - labelAmt) * Math.min(1, dt * 8);
      spring(btn, "press", "pressV", btn.pressTarget, 22, 0.65, dt);

      const g = geo();
      if (cur.present) {
        const r = getHitRect();
        cur.x = g.cx + (cur.cx - (r.left + r.width / 2));
        cur.y = g.cy + (cur.cy - (r.top + r.height / 2));
      }
      const dEdge = cur.present ? pillEdge(cur.x, cur.y, g).d : 1e5;
      const aware = cur.present && cur.mouse ? 1 - smoothstepJS(P.reach, P.awareness, dEdge) : 0;
      awareNow = aware;

      const over = dEdge < 2;
      spring(btn, "lift", "liftV", over ? 1 : 0, 14, 0.78, dt);

      if (cur.present && cur.mouse && dEdge > 2 && dEdge < P.reach && time - lastSpawn > 0.12 && time - lastSnap > 0.45) {
        const activeReach = strands.filter((s) => s.kind === "reach" && s.state !== "recoil").length;
        if (activeReach < P.maxStrands) {
          spawnReach(g);
          lastSpawn = time;
        }
      } else if (dEdge >= P.reach || !cur.present) {
        releaseAll(false);
      } else if (over) {
        releaseAll(true);
      }

      if (time > nextProbe && strands.length < MAXS - 3) {
        spawnProbe(g);
        nextProbe = time + rand(2.2, 4.5);
      }

      acc += dt;
      while (acc >= SUB) {
        for (let i = strands.length - 1; i >= 0; i--) {
          stepStrand(strands[i], SUB, g);
          if (strands[i].dead) strands.splice(i, 1);
        }
        acc -= SUB;
      }

      for (let i = ripples.length - 1; i >= 0; i--) {
        ripples[i].age += dt;
        if (ripples[i].age > 0.85) ripples.splice(i, 1);
      }

      draw();
      raf = requestAnimationFrame(frame);
    };

    function smoothstepJS(e0, e1, x) {
      const t = clamp((x - e0) / (e1 - e0), 0, 1);
      return t * t * (3 - 2 * t);
    }

    layout();
    wake();

    return {
      setLabel,
      destroy() {
        destroyed = true;
        cancelAnimationFrame(raf);
        io && io.disconnect();
        document.removeEventListener("visibilitychange", onVisibility);
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerdown", onDown);
        window.removeEventListener("pointerup", onUp);
        document.removeEventListener("mouseleave", onLeave);
        window.removeEventListener("scroll", onScrollMark);
        window.removeEventListener("resize", onResizeMark);
        canvas.remove();
      }
    };
  }

  window.createVenomEngine = createVenomEngine;
})();
