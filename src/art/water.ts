import waves from './sea.glsl?raw';

// Render only the bottom quarter of the scene. A still of the same shader sits under it.
const vertex = `#version 300 es
void main() {
  vec2 corner = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(corner * 2. - 1., 0., 1.);
}`;
const fragment = `#version 300 es
precision highp float;
uniform float aspect;
uniform float elapsed;
uniform vec2 size;
out vec4 color;
${waves}
void main() {
  vec2 p = gl_FragCoord.xy / size;
  color = vec4(sea(vec2(p.x, 1. - p.y * .266), elapsed), 1.);
}`;

export function createWater(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl2', {
    alpha: false, antialias: false, depth: false, stencil: false,
    powerPreference: 'low-power', failIfMajorPerformanceCaveat: true,
  });
  const program = gl?.createProgram();
  if (!gl || !program) return;
  for (const [type, code] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type);
    if (!shader) {
      gl.deleteProgram(program);
      return;
    }
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return;
  }
  gl.useProgram(program);
  const seconds = gl.getUniformLocation(program, 'elapsed');
  const size = gl.getUniformLocation(program, 'size');
  const aspect = gl.getUniformLocation(program, 'aspect');
  function draw(time: number) {
    gl!.uniform1f(seconds, time);
    gl!.drawArrays(gl!.TRIANGLES, 0, 3);
  }
  return {
    resize(time: number) {
      const ratio = Math.min(window.devicePixelRatio, 1.5, 1800 / Math.max(canvas.clientWidth, 1));
      canvas.width = Math.round(canvas.clientWidth * ratio);
      canvas.height = Math.round(canvas.clientHeight * ratio);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(size, canvas.width, canvas.height);
      gl.uniform1f(aspect, matchMedia('(max-width: 740px)').matches ? 864 / 1176 : 2048 / 976);
      draw(time);
    },
    draw,
    dispose() { gl.deleteProgram(program); },
  };
}
