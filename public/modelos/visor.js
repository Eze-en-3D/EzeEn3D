// Same camera and material at rest and in motion. Each model has one indexed mesh.
const vertex = `#version 300 es
layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
layout(location=2) in float material;
layout(location=3) in vec4 lighting;
layout(location=4) in vec2 endLight;
uniform int model;
uniform float progress;
out vec3 point, surface, view;
out vec4 light;
out float finish, flatFace;

mat2 rotation(float angle) {
  float c = cos(angle), s = sin(angle);
  return mat2(c, s, -s, c);
}
vec3 orient(vec3 p) {
  if (model == 1) {
    p.xy = rotation(-.25 + .81*progress) * p.xy;
    p.yz = rotation(-.795 + .27*progress) * p.yz;
    p.xy = rotation(.63) * p.xy;
  } else if (model == 2) {
    p.xy = rotation(.89*progress) * p.xy;
    p.yz = rotation(-1.257 + .125*progress) * p.yz;
    p.xy = rotation(-.235 + .335*progress) * p.xy;
  } else {
    p.xz = rotation(-.325*progress) * p.xz;
    p.yz = rotation(-.67 + .45*progress) * p.yz;
    p.xy = rotation(.48 - .37*progress) * p.xy;
  }
  return p;
}

void main() {
  point = position / 512.;
  vec3 p = orient(point);
  surface = orient(normal);
  view = vec3(0., 0., 340.) - p;
  finish = material;
  flatFace = abs(normal.z);
  light = lighting;
  light.yz = mix(lighting.yz, endLight, progress);
  float span = model == 1 ? 84. : model == 2 ? 97. : 88.;
  float w = view.z / 340.;
  if (model == 3) p.x += 4.*w;
  gl_Position = vec4(p.xy * (2./span), -p.z/80., w);
}`;

const fragment = `#version 300 es
precision highp float;
precision highp int;
uniform int model;
in vec3 point, surface, view;
in vec4 light;
in float finish, flatFace;
out vec4 outputColor;

vec2 lamp(vec3 n, vec3 v, vec3 dir, float shadow, vec3 power) {
  vec3 l = normalize(dir);
  float f = max(dot(n, l), 0.);
  float h = max(dot(n, normalize(v+l)), 0.);
  float highlight = pow(h, power.y) * shadow * power.z * smoothstep(0., .1, f);
  return vec2(f * power.x * (.9*shadow + .1*light.x), highlight);
}

void main() {
  vec3 n = normalize(surface), v = normalize(view);
  vec3 color = model == 1 ? vec3(1., .079, .0006) :
               model == 2 ? vec3(.16, .054, .72) : vec3(.002, .227, .44);
  if (finish > .5) color = vec3(.94, .9, .84);
  vec2 intensity = vec2(.385 * light.x, 0.);
  intensity += lamp(n, v, vec3(-.73,1.,.85), light.y, vec3(1.31,31.,.154));
  intensity += lamp(n, v, vec3(.87,.56,-.53), light.z, vec3(1.1,32.,.55));
  intensity += lamp(n, v, vec3(-.3,-.75,.2), light.w, vec3(.25,24.,.047));
  intensity.y += pow(1. - clamp(dot(n,v), 0., 1.), 4.) * .23 * light.x;
  // Filter the printed layer lines when they become smaller than a pixel.
  float layers = flatFace > .985 ? (point.x + point.y) * 1.708 :
                 point.z / (model == 1 ? .255 : .242);
  float textureAmount = 1. - smoothstep(.26, .5, fwidth(layers));
  float shade = .944 + .055 * textureAmount * sin(layers*6.283185 + 1.14);
  if (finish > 1.5) {
    color = vec3(.48,.5,.55);
    intensity.x *= .1 + pow(.5+.5*cos(24.*n.x-10.*n.z),1.8);
    shade = 1.;
  }
  vec3 rgb = (color * intensity.x + vec3(1.,.99,.96)*intensity.y) * shade;
  outputColor = vec4(pow(rgb, vec3(1./2.2)), 1.);
}`;

function renderer(canvas) {
  const gl = canvas.getContext("webgl2", {
    alpha: true, antialias: true, powerPreference: "low-power", failIfMajorPerformanceCaveat: true,
  });
  if (!gl) return;
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  let model, progress;

  async function load(url) {
    const response = await fetch(url);
    if (!response.ok) throw new Error("mesh");
    const stream = response.body.pipeThrough(new DecompressionStream("gzip"));
    const data = await new Response(stream).arrayBuffer();
    // Let the driver compile while the first mesh downloads.
    if (!model) {
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error("WebGL program");
      gl.useProgram(program);
      gl.enable(gl.DEPTH_TEST);
      model = gl.getUniformLocation(program, "model");
      progress = gl.getUniformLocation(program, "progress");
    }
    // Three uint32s, 16 bytes per vertex, then delta-coded uint16 indices.
    const [id, count, length] = new Uint32Array(data, 0, 3);
    if (id < 1 || id > 3 || !count || !length || length % 3 || data.byteLength !== 12 + count*16 + length*2) {
      throw new Error("mesh format");
    }
    // Grouping vertex bytes by offset keeps the download small. Repack once.
    const packed = new Uint8Array(data, 12, count*16);
    const vertices = new Uint8Array(packed.length);
    for (let i = 0; i < 16; i++) {
      for (let j = 0; j < count; j++) vertices[j*16+i] = packed[i*count+j];
    }
    const indices = new Uint16Array(data, 12 + count*16);
    for (let i = 1; i < length; i++) indices[i] += indices[i-1];
    const array = gl.createVertexArray();
    gl.bindVertexArray(array);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
    function attribute(index, size, type, normalized, offset) {
      gl.enableVertexAttribArray(index);
      gl.vertexAttribPointer(index, size, type, normalized, 16, offset);
    }
    attribute(0, 3, gl.SHORT, false, 0);
    attribute(1, 3, gl.BYTE, true, 6);
    attribute(2, 1, gl.UNSIGNED_BYTE, false, 9);
    attribute(3, 4, gl.UNSIGNED_BYTE, true, 10);
    attribute(4, 2, gl.UNSIGNED_BYTE, true, 14);
    return (turn, size) => {
      if (canvas.width !== size || canvas.height !== size) {
        canvas.width = canvas.height = size;
        gl.viewport(0, 0, size, size);
      }
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.bindVertexArray(array);
      gl.uniform1i(model, id);
      gl.uniform1f(progress, turn);
      gl.drawElements(gl.TRIANGLES, length, gl.UNSIGNED_SHORT, 0);
    };
  }
  return load;
}

function init(gallery) {
  const motion = matchMedia("(prefers-reduced-motion: no-preference)");
  const connection = navigator.connection;
  if (!motion.addEventListener || !window.DecompressionStream || !window.WebGL2RenderingContext ||
      !window.IntersectionObserver || !window.ResizeObserver || navigator.hardwareConcurrency < 4 ||
      navigator.deviceMemory < 4 || connection?.saveData || /2g|3g/.test(connection?.effectiveType) ||
      connection?.downlink < 3) return;

  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  const models = new Map();
  let load, drawing, label, draw, visible = false, failed = false;
  let pixels = 0, travel = 0, frame = 0, last = -1, previousTime = 0;

  // Read absolute scroll position, including movement during initial loading.
  // Only smooth large jumps (mouse wheels), then stop requesting frames.
  function paint(now) {
    frame = 0;
    if (!draw || !travel || !visible || document.hidden) return;
    const target = Math.min(1, Math.max(0, window.scrollY / travel));
    if (last === target && canvas.isConnected) return;
    const dt = Math.min(32, Math.max(6, now - previousTime));
    previousTime = now;
    const delta = target - last;
    const lag = last < 0 ? 0 : Math.max(0, Math.abs(delta) - 3 / travel) * Math.exp(-dt / 28);
    last = target - Math.sign(delta) * lag;
    draw(last, pixels);
    if (!canvas.isConnected) {
      drawing.insertBefore(canvas, label);
      drawing.classList.add("rendered");
    }
    label.style.opacity = Math.max(0, 1 - last * 6);
    if (last !== target) queue();
  }

  function queue() {
    if (draw && !frame) frame = requestAnimationFrame(paint);
  }

  // Measure only on layout changes. On mobile the copy above the model is
  // part of its travel. Ignore tiny transient viewports while resizing.
  function measure() {
    if (!drawing) return;
    const rect = drawing.getBoundingClientRect();
    if (rect.width < 120) return;
    const side = Math.min(1200, Math.round(rect.width * Math.max(1.5, Math.min(2.5, devicePixelRatio))));
    const distance = Math.round(Math.max(rect.width, rect.top + window.scrollY + rect.width * .72));
    if (side === pixels && distance === travel) return;
    pixels = side;
    travel = distance;
    last = -1;
    queue();
  }
  const resize = new ResizeObserver(measure);

  function reset() {
    cancelAnimationFrame(frame);
    travel = frame = 0;
    last = -1;
    draw = null;
    resize.disconnect();
    canvas.remove();
    drawing?.classList.remove("rendered");
    label?.style.removeProperty("opacity");
    drawing = null;
  }

  async function sync() {
    const enabled = !failed && motion.matches;
    const active = enabled && visible && !document.hidden;
    if (active) window.addEventListener("scroll", queue, { passive: true });
    else window.removeEventListener("scroll", queue);
    const next = gallery.querySelector(".model:not([hidden]) .model-drawing");
    if (!enabled || next !== drawing) reset();
    if (!active) return;
    if (drawing) return queue();
    drawing = next;
    label = next.querySelector(".dimension");
    const initialY = window.scrollY;
    const url = next.querySelector("img").dataset.turn;
    measure();
    resize.observe(next);
    try {
      load ??= renderer(canvas);
      if (!load) {
        failed = true;
        return sync();
      }
      if (!models.has(url)) models.set(url, load(url));
      const render = await models.get(url);
      if (drawing !== next) return;
      draw = render;
      if (window.scrollY !== initialY) {
        // Catch up smoothly even if the first gesture ended before the download.
        last = 0;
        previousTime = performance.now();
      }
      queue();
    } catch {
      // The original picture remains visible and linked if 3D is unavailable.
      models.delete(url);
      if (drawing === next) reset();
    }
  }

  canvas.addEventListener("webglcontextlost", () => { failed = true; sync(); });
  gallery.addEventListener("modelchange", sync);
  document.addEventListener("visibilitychange", sync);
  motion.addEventListener("change", sync);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }, { rootMargin: "0px 0px 180px" }).observe(gallery);
}

init(document.querySelector(".model-gallery"));
