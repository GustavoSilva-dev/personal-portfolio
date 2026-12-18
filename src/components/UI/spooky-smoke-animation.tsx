import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

const fragmentShaderSource = `#version 300 es
precision highp float;
out vec4 O;
uniform float time;
uniform vec2 resolution;
uniform vec3 u_color;
uniform float u_opacity;

#define FC gl_FragCoord.xy
#define R resolution
#define T (time+660.)

float rnd(vec2 p){p=fract(p*vec2(12.9898,78.233));p+=dot(p,p+34.56);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);return mix(mix(rnd(i),rnd(i+vec2(1,0)),u.x),mix(rnd(i+vec2(0,1)),rnd(i+1.),u.x),u.y);}
float fbm(vec2 p){float t=.0,a=1.;for(int i=0;i<5;i++){t+=a*noise(p);p*=mat2(1,-1.2,.2,1.2)*2.;a*=.5;}return t;}

void main(){
  vec2 uv=(FC-.5*R)/R.y;
  vec3 col=vec3(1);
  uv.x+=.25;
  uv*=vec2(2,1);

  float n=fbm(uv*.28-vec2(T*.01,0));
  n=noise(uv*3.+n*2.);

  col.r-=fbm(uv+vec2(0,T*.015)+n);
  col.g-=fbm(uv*1.003+vec2(0,T*.015)+n+.003);
  col.b-=fbm(uv*1.006+vec2(0,T*.015)+n+.006);

  col=mix(col, u_color, dot(col,vec3(.21,.71,.07)));

  col=mix(vec3(.08),col,min(time*.1,1.));
  col=clamp(col,.08,1.);
  O=vec4(col*u_opacity,u_opacity);
}`;

const vertexShaderSource = `#version 300 es
precision highp float;
in vec4 position;
void main(){gl_Position=position;}`;

class SmokeRenderer {
    private readonly vertices = [-1, 1, -1, -1, 1, 1, 1, -1];
    private readonly canvas: HTMLCanvasElement;
    private readonly gl: WebGL2RenderingContext;
    private program: WebGLProgram | null = null;
    private vertexShader: WebGLShader | null = null;
    private fragmentShader: WebGLShader | null = null;
    private buffer: WebGLBuffer | null = null;
    private resolutionLocation: WebGLUniformLocation | null = null;
    private timeLocation: WebGLUniformLocation | null = null;
    private colorLocation: WebGLUniformLocation | null = null;
    private opacityLocation: WebGLUniformLocation | null = null;
    private color: [number, number, number] = [0.5, 0.5, 0.5];
    private opacity = 0.85;

    constructor(canvas: HTMLCanvasElement, gl: WebGL2RenderingContext) {
        this.canvas = canvas;
        this.gl = gl;
        this.setup();
    }

    get isReady() {
        return this.program !== null && this.buffer !== null;
    }

    updateColor(color: [number, number, number]) {
        this.color = color;
    }

    updateOpacity(opacity: number) {
        this.opacity = Number.isFinite(opacity) ? Math.min(1, Math.max(0, opacity)) : 0.85;
    }

    updateScale() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const { width, height } = this.canvas.getBoundingClientRect();
        this.canvas.width = Math.max(1, Math.round(width * dpr));
        this.canvas.height = Math.max(1, Math.round(height * dpr));
        this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    }

    render(now: number) {
        const { gl, program, buffer } = this;
        if (!program || !buffer || !gl.isProgram(program)) return;

        gl.clearColor(0, 0, 0, 1);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.useProgram(program);
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.uniform2f(this.resolutionLocation, this.canvas.width, this.canvas.height);
        gl.uniform1f(this.timeLocation, now * 1e-3);
        gl.uniform3fv(this.colorLocation, this.color);
        gl.uniform1f(this.opacityLocation, this.opacity);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }

    dispose() {
        const { gl } = this;
        if (this.buffer) gl.deleteBuffer(this.buffer);
        if (this.program) gl.deleteProgram(this.program);
        if (this.vertexShader) gl.deleteShader(this.vertexShader);
        if (this.fragmentShader) gl.deleteShader(this.fragmentShader);
        this.buffer = null;
        this.program = null;
        this.vertexShader = null;
        this.fragmentShader = null;
    }

    private compileShader(type: number, source: string) {
        const shader = this.gl.createShader(type);
        if (!shader) {
            console.error("Unable to create the smoke background shader.");
            return null;
        }

        this.gl.shaderSource(shader, source);
        this.gl.compileShader(shader);

        if (!this.gl.getShaderParameter(shader, this.gl.COMPILE_STATUS)) {
            console.error(`Smoke background shader compilation error: ${this.gl.getShaderInfoLog(shader)}`);
            this.gl.deleteShader(shader);
            return null;
        }

        return shader;
    }

    private setup() {
        const { gl } = this;
        const vertexShader = this.compileShader(gl.VERTEX_SHADER, vertexShaderSource);
        const fragmentShader = this.compileShader(gl.FRAGMENT_SHADER, fragmentShaderSource);

        if (!vertexShader || !fragmentShader) {
            if (vertexShader) gl.deleteShader(vertexShader);
            if (fragmentShader) gl.deleteShader(fragmentShader);
            return;
        }

        const program = gl.createProgram();
        if (!program) {
            console.error("Unable to create the smoke background WebGL program.");
            gl.deleteShader(vertexShader);
            gl.deleteShader(fragmentShader);
            return;
        }

        gl.attachShader(program, vertexShader);
        gl.attachShader(program, fragmentShader);
        gl.linkProgram(program);

        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
            console.error(`Smoke background program linking error: ${gl.getProgramInfoLog(program)}`);
            gl.deleteProgram(program);
            gl.deleteShader(vertexShader);
            gl.deleteShader(fragmentShader);
            return;
        }

        this.program = program;
        this.vertexShader = vertexShader;
        this.fragmentShader = fragmentShader;
        this.resolutionLocation = gl.getUniformLocation(program, "resolution");
        this.timeLocation = gl.getUniformLocation(program, "time");
        this.colorLocation = gl.getUniformLocation(program, "u_color");
        this.opacityLocation = gl.getUniformLocation(program, "u_opacity");

        const buffer = gl.createBuffer();
        if (!buffer) {
            console.error("Unable to create the smoke background vertex buffer.");
            return;
        }

        const positionLocation = gl.getAttribLocation(program, "position");
        if (positionLocation < 0) {
            console.error("Unable to locate the smoke background vertex position.");
            gl.deleteBuffer(buffer);
            return;
        }

        this.buffer = buffer;
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(this.vertices), gl.STATIC_DRAW);
        gl.enableVertexAttribArray(positionLocation);
        gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);
    }
}

function hexToRgb(hex: string): [number, number, number] | null {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    if (!result) return null;

    return [
        parseInt(result[1], 16) / 255,
        parseInt(result[2], 16) / 255,
        parseInt(result[3], 16) / 255,
    ];
}

interface SmokeBackgroundProps {
    smokeColor?: string;
    opacity?: number;
    className?: string;
}

function SmokeBackground({ smokeColor = "#4a0000", opacity = 0.85, className = "" }: SmokeBackgroundProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const rendererRef = useRef<SmokeRenderer | null>(null);
    const shouldReduceMotion = useReducedMotion();

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false });
        if (!gl) {
            console.error("WebGL2 is required to render the smoke background.");
            return;
        }

        const renderer = new SmokeRenderer(canvas, gl);
        if (!renderer.isReady) {
            renderer.dispose();
            return;
        }

        rendererRef.current = renderer;

        const handleResize = () => {
            renderer.updateScale();
            if (shouldReduceMotion) renderer.render(10_000);
        };
        handleResize();
        window.addEventListener("resize", handleResize);

        let animationFrameId: number | null = null;
        const loop = (now: number) => {
            renderer.render(now);
            if (!shouldReduceMotion) animationFrameId = requestAnimationFrame(loop);
        };

        if (shouldReduceMotion) {
            renderer.render(10_000);
        } else {
            animationFrameId = requestAnimationFrame(loop);
        }

        return () => {
            window.removeEventListener("resize", handleResize);
            if (animationFrameId !== null) cancelAnimationFrame(animationFrameId);
            renderer.dispose();
            rendererRef.current = null;
        };
    }, [shouldReduceMotion]);

    useEffect(() => {
        const color = hexToRgb(smokeColor);
        if (color) {
            rendererRef.current?.updateColor(color);
        } else {
            console.error(`Invalid smokeColor value: ${smokeColor}`);
        }

        rendererRef.current?.updateOpacity(opacity);
        if (shouldReduceMotion) rendererRef.current?.render(10_000);
    }, [smokeColor, opacity, shouldReduceMotion]);

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            className={`pointer-events-none fixed inset-0 z-0 block h-full w-full ${className}`.trim()}
        />
    );
}

export { SmokeBackground };
