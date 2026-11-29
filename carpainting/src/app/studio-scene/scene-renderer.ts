// The two original GLBs use indexed, untextured triangle meshes in model space.
type Vec3 = [number, number, number];
export type Finish = 'graphite' | 'pearl' | 'copper';

const finishes: Record<Finish, [Vec3, number, number]> = {
  graphite: [[.25, .28, .32], .82, .18],
  pearl: [[.83, .82, .76], .39, .22],
  copper: [[.67, .25, .11], .7, .38]
};

interface Glb {
  buffers: { byteLength: number }[];
  bufferViews: { buffer: number; byteOffset?: number; byteLength: number; byteStride?: number }[];
  accessors: { bufferView: number; byteOffset?: number; componentType: number; count: number; type: string }[];
  meshes: { primitives: { attributes: { POSITION: number; NORMAL: number }; indices: number; material: number }[] }[];
  materials: { name: string; pbrMetallicRoughness: { baseColorFactor: number[]; metallicFactor: number; roughnessFactor: number } }[];
}

const vertex = `#version 300 es
in vec3 position;
in vec3 normal;
uniform vec3 direction;
uniform vec3 rightAxis;
uniform vec3 upAxis;
uniform vec2 scale;
uniform float centerY;
out vec3 N;
out vec3 P;
void main() {
  vec3 p = position - vec3(0., centerY, 0.);
  gl_Position = vec4(dot(p,rightAxis)*scale.x, dot(p,upAxis)*scale.y, -dot(p,direction)*.12, 1.);
  P=position;
  N=normal;
}`;
const fragment = `#version 300 es
precision highp float;
in vec3 N;
in vec3 P;
uniform vec3 direction;
uniform vec3 base;
uniform float metal;
uniform float rough;
uniform float sweep;
uniform float luminous;
uniform float glass;
out vec4 color;
float band(float d, float width, float blur) {
  return 1.-smoothstep(width, width+blur, abs(d));
}
void main() {
  vec3 n=normalize(N);
  if (dot(n,direction)<0.) n=-n;
  vec3 eye=normalize(direction*8.5-(P-vec3(0.,.72,0.)));
  vec3 r=reflect(-eye, n);
  float blur=rough*rough*.56+.012;
  float ceiling=smoothstep(-.03,.85,r.y);
  float broad=band(r.y-.36-.14*r.x,.13,.22+blur);
  float roof=band(r.y-.78+.23*r.x,.075,.065+blur);
  float strip=band(r.y-.18-.10*r.x,.016,blur);
  float edge=band(r.x+.42-.24*r.y,.022,.022+blur)*smoothstep(.06,.4,r.y);
  vec3 env=vec3(.027,.029,.032)+vec3(.16,.17,.18)*ceiling;
  env+=vec3(.61,.65,.71)*broad*(.47+.53*smoothstep(-.8,.55,-r.z));
  env+=vec3(.87,.88,.89)*roof + vec3(1.,.87,.68)*strip*.79 + vec3(.63,.69,.78)*edge;
  env+=vec3(.11,.088,.066)*band(r.y+.34,.20,.18);
  env+=vec3(1.,.91,.74)*band(r.x-sweep-.12*r.y,.025,.09)*smoothstep(-.23,.22,r.y);
  float ndv=clamp(dot(n,normalize(direction)),0.,1.);
  float fres=.055+.945*pow(1.-ndv,4.);
  float light=.34+.48*max(0.,dot(n,normalize(vec3(-.2,.95,-.6))))+.18*max(0.,n.y);
  vec3 lit=base*light*(.87-metal*.56);
  lit+=env*(mix(vec3(.10),base*.53+vec3(.38),metal)+fres*.39)*(1.-rough*.43);
  lit*=mix(.77,1.,smoothstep(.24,.85,P.y));
  lit=mix(lit,base*.72+env*(.115+.54*fres),glass);
  lit=mix(lit,vec3(.98,.96,.88),luminous);
  color=vec4(pow(max(vec3(0.),lit),vec3(.83)),1.);
}`;

export function createScene(canvas: HTMLCanvasElement, bytes: ArrayBuffer, panel: boolean) {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: false });
  if (!gl) throw new Error('WebGL2 unavailable');
  const view = new DataView(bytes);
  if (view.getUint32(0, true) !== 0x46546c67 || view.getUint32(4, true) !== 2) throw new Error('Invalid binary glTF');
  const jsonSize = view.getUint32(12, true);
  const model: Glb = JSON.parse(new TextDecoder().decode(new Uint8Array(bytes, 20, jsonSize)));
  const binaryStart = 28 + jsonSize;
  const buffers: WebGLBuffer[] = [];
  const vaos: WebGLVertexArrayObject[] = [];
  const shaders: WebGLShader[] = [];
  const program = gl.createProgram()!;
  function dispose() {
    vaos.forEach(v => gl!.deleteVertexArray(v));
    buffers.forEach(b => gl!.deleteBuffer(b));
    shaders.forEach(s => gl!.deleteShader(s));
    gl!.deleteProgram(program);
  }
  try {
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const shader = gl.createShader(type)!;
      shaders.push(shader);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error('Studio shader unavailable');
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error('Studio lighting unavailable');
    gl.useProgram(program);
    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const u = { direction: uniform('direction'), right: uniform('rightAxis'), up: uniform('upAxis'), scale: uniform('scale'), center: uniform('centerY'), base: uniform('base'), metal: uniform('metal'), rough: uniform('rough'), sweep: uniform('sweep'), luminous: uniform('luminous'), glass: uniform('glass') };
    const upload = (accessorIndex: number, target: number) => {
      const a = model.accessors[accessorIndex], b = model.bufferViews[a.bufferView];
      const buffer = gl.createBuffer()!;
      buffers.push(buffer);
      gl.bindBuffer(target, buffer);
      gl.bufferData(target, new Uint8Array(bytes, binaryStart + (b.byteOffset ?? 0), b.byteLength), gl.STATIC_DRAW);
      return { ...a, stride: b.byteStride ?? 0 };
    };
    const batches = model.meshes[0].primitives.map(p => {
      const vao = gl.createVertexArray()!;
      vaos.push(vao);
      gl.bindVertexArray(vao);
      for (const [name, index] of [['position', p.attributes.POSITION], ['normal', p.attributes.NORMAL]] as const) {
        const a = upload(index, gl.ARRAY_BUFFER), location = gl.getAttribLocation(program, name);
        gl.enableVertexAttribArray(location);
        gl.vertexAttribPointer(location, 3, a.componentType, false, a.stride, a.byteOffset ?? 0);
      }
      const a = upload(p.indices, gl.ELEMENT_ARRAY_BUFFER);
      return { vao, index: a, mat: model.materials[p.material] };
    });
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.clearColor(0, 0, 0, 0);
    function draw(angle: number, finish: Finish, sweep: number) {
      gl!.viewport(0, 0, canvas.width, canvas.height);
      gl!.clear(gl!.COLOR_BUFFER_BIT | gl!.DEPTH_BUFFER_BIT);
      const elev = panel ? .18 : .195, sa = Math.sin(angle), ca = Math.cos(angle), se = Math.sin(elev), ce = Math.cos(elev);
      const aspect = canvas.width / canvas.height, halfWidth = Math.max(panel ? 2.13 : 2.48, aspect * (panel ? .90 : 1.04));
      gl!.uniform3f(u.direction, sa * ce, se, -ca * ce);
      gl!.uniform3f(u.right, -ca, 0, -sa);
      gl!.uniform3f(u.up, -sa * se, ce, ca * se);
      gl!.uniform2f(u.scale, 1 / halfWidth, aspect / halfWidth);
      gl!.uniform1f(u.center, panel ? .74 : .66);
      gl!.uniform1f(u.sweep, sweep);
      for (const { vao, index, mat } of batches) {
        const m = mat.pbrMetallicRoughness;
        const material = panel && mat.name === 'paint' ? finishes[finish] : [m.baseColorFactor, m.metallicFactor, m.roughnessFactor] as const;
        gl!.uniform3fv(u.base, material[0].slice(0, 3));
        gl!.uniform1f(u.metal, material[1]);
        gl!.uniform1f(u.rough, material[2]);
        gl!.uniform1f(u.luminous, mat.name === 'lamp' ? .8 : 0);
        gl!.uniform1f(u.glass, mat.name === 'glass' ? 1 : 0);
        gl!.bindVertexArray(vao);
        gl!.drawElements(gl!.TRIANGLES, index.count, index.componentType, index.byteOffset ?? 0);
      }
    }
    return { draw, dispose };
  } catch (error) {
    dispose();
    throw error;
  }
}
