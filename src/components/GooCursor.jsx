import React, { useEffect, useRef } from 'react'

export default function GooCursor() {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(pointer:fine)').matches) return
    const cv = canvasRef.current
    if (!cv) return
    const gl = cv.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'high-performance' })
    if (!gl) return

    // ---- tweak ----
    const SIZE = 12;          // head radius (px)
    const MELT = 0.85;        // how much drops melt back into the body when they touch
    const LOOSE = 1;          // <1 tighter, >1 longer smear
    const SNAP = 46;          // head follow speed (higher = tighter to the mouse)
    const BUMP = 0.5;         // lumpy texture along the stretched tail (round base stays clean)
    const WAVE = 0.12;        // slime pulses travelling down the tail
    const BREAK = 0.5;        // tail pinching into segments, from the sides and clean through (0 = never breaks)
    const DROPS_LIFE = 1.1;   // how long loose drops last before shrinking away (higher = longer)
    const BG = [1, 1, 1];     // white blob + difference = negative of whatever is underneath
    // ---------------

    const B = 6, S = 3, M = (B - 1) * S + 1, D = 4, N = M + D;   // body nodes -> spline points, + free drops
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    
    const fs = `precision highp float;
    #define M ${M}
    #define N ${N}
    uniform vec2 uP[N]; uniform float uR[N]; uniform vec2 uRes; uniform vec3 uBG;
    uniform float uAA,uMelt,uBump,uStretch,uPh,uHead,uBreak;
    uniform float uS[M];
    uniform float uW[M];
    float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);}
    float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
    void main(){
      vec2 p=vec2(glFragCoord.x,uRes.y-glFragCoord.y);
      float d=1e5;
      for(int i=0;i<M-1;i++){
        vec2 a=uP[i],b=uP[i+1],pa=p-a,ba=b-a;
        float h=clamp(dot(pa,ba)/max(dot(ba,ba),1e-3),0.,1.);
        d=min(d,length(pa-ba*h)-mix(uR[i],uR[i+1],h));
      }
      float ws=0.,sh=0.;
      for(int i=0;i<M-1;i++){
        vec2 a=uP[i],b=uP[i+1],pa=p-a,ba=b-a;
        float h=clamp(dot(pa,ba)/max(dot(ba,ba),1e-3),0.,1.);
        float rr=mix(uR[i],uR[i+1],h), dd=length(pa-ba*h)-rr;
        float wt=exp(-(dd-d)/(uHead*.05));
        float sA=mix(uS[i],uS[i+1],h)/uHead, side=(ba.x*pa.y-ba.y*pa.x)>0.?1.:0.;
        float dw=mix(uW[i],uW[i+1],h);
        float w=smoothstep(1.3,3.6,sA)*uStretch*dw, wb=smoothstep(2.4,5.2,sA)*uStretch*smoothstep(.3,1.,dw);
        float n=vn(vec2(sA*.45-uPh*.5,side*5.3+2.))*.65+vn(vec2(sA*1.1+uPh*.4,side*9.1))*.35-.5;
        float pw=smoothstep(.6,.92,vn(vec2(sA*.38-uPh*.45,side*6.7+11.)));
        sh+=wt*(n*2.*uBump*max(rr,uHead*.22)*w+pw*rr*1.3*uBreak*wb);
        ws+=wt;
      }
      d+=sh/max(ws,1e-4);
      for(int i=M;i<N;i++){
        d=smin(d,length(p-uP[i])-uR[i],uMelt*uR[i]*2.4+1.);
      }
      float m=1.-smoothstep(-uAA,uAA,d);
      glFragColor=vec4(uBG*m,1.);
    }`.replace(/glFragCoord/g, 'gl_FragCoord').replace(/glFragColor/g, 'gl_FragColor');
    
    const vs = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
    const pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { console.warn(gl.getProgramInfoLog(pr)); return; }
    gl.useProgram(pr);
    
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const al = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(al); gl.vertexAttribPointer(al, 2, gl.FLOAT, false, 0, 0);
    
    const U = n => gl.getUniformLocation(pr, n);
    const uP = U('uP[0]'), uR = U('uR[0]'), uRes = U('uRes'), uBG = U('uBG'), uAA = U('uAA'), uMelt = U('uMelt'),
          uBump = U('uBump'), uStretch = U('uStretch'), uPh = U('uPh'), uHead = U('uHead'), uBreak = U('uBreak'), uS = U('uS[0]'), uW = U('uW[0]');
    document.documentElement.classList.add('goo');
    gl.uniform3f(uBG, BG[0], BG[1], BG[2]);

    let W = 0, H = 0;
    const fit = () => { W = cv.width = Math.round(window.innerWidth * dpr); H = cv.height = Math.round(window.innerHeight * dpr); gl.viewport(0, 0, W, H); };
    fit(); window.addEventListener('resize', fit);

    const nodes = Array.from({ length: B }, () => ({ x: 0, y: 0, vx: 0, vy: 0 }));
    const stiff = [0, 900, 780, 680, 600, 520].map(s => s / LOOSE);
    const base  = [1, .88, .76, .62, .5, .38];
    const drops = Array.from({ length: D }, () => ({ x: 0, y: 0, vx: 0, vy: 0, r: 0, age: 0, hold: 0 }));
    let mx = 0, my = 0, grow = 1, tgt = 1, press = 1, on = false, last = 0, cd = 0, ext = 0, ph = 0, gv = 0, clicked = false;

    const move = e => {
      const list = e.getCoalescedEvents ? e.getCoalescedEvents() : null;
      const s = list && list.length ? list[list.length - 1] : e;
      mx = s.clientX; my = s.clientY;
      if (!on) { nodes.forEach(n => { n.x = mx; n.y = my; }); on = true; cv.style.opacity = 1; }
      tgt = e.target && e.target.closest && e.target.closest('a,button,[data-hover]') ? 2 : 1;
    };
    window.addEventListener('pointermove', move, { passive: true, capture: true });
    window.addEventListener('mousemove', move, { passive: true, capture: true });
    window.addEventListener('pointerdown', () => { press = .7; clicked = true; }, true);
    window.addEventListener('pointerup', () => press = 1, true);
    
    const onMouseLeave = () => cv.style.opacity = 0;
    const onMouseEnter = () => on && (cv.style.opacity = 1);
    document.documentElement.addEventListener('mouseleave', onMouseLeave);
    document.documentElement.addEventListener('mouseenter', onMouseEnter);

    const cr = (a, b, c, d, t) => .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
    const WA = new Float32Array(M), S_ = new Float32Array(M), P = new Float32Array(N * 2), Rr = new Float32Array(N), rad = new Float32Array(B);

    let reqId;

    function frame(ms) {
      const t = ms / 1000, dt = Math.min(last ? t - last : .016, .05); last = t;
      const h = nodes[0], px = h.x, py = h.y, f0 = 1 - Math.exp(-SNAP * dt);
      h.x += (mx - h.x) * f0; h.y += (my - h.y) * f0;
      const sp = Math.hypot(h.x - px, h.y - py) / dt;
      const steps = Math.ceil(dt / (1 / 240)), hs = dt / steps;
      for (let s = 0; s < steps; s++) {
        for (let i = 1; i < B; i++) {
          const n = nodes[i], a = nodes[i - 1], c = 2 * Math.sqrt(stiff[i]);
          n.vx += (stiff[i] * (a.x - n.x) - c * n.vx) * hs; n.vy += (stiff[i] * (a.y - n.y) - c * n.vy) * hs;
          n.x += n.vx * hs; n.y += n.vy * hs;
        }
      }
      
      { const sk = 480, sc = 2 * .5 * Math.sqrt(sk), tg = tgt * press;
        for (let s = 0; s < steps; s++) { gv += (sk * (tg - grow) - sc * gv) * hs; grow += gv * hs; } }
      const R = SIZE * grow * dpr;
      const tip = nodes[B - 1];
      const stretch = Math.min(Math.max((Math.hypot(tip.x - h.x, tip.y - h.y) * dpr - R * .3) / (R * 1.8), 0), 1);

      ext += (stretch - ext) * (1 - Math.exp(-(stretch > ext ? 30 : 16) * dt));
      ph += dt * (.25 + 1.6 * ext);

      cd -= dt;
      if (on && stretch > .5 && sp > 350 && cd <= 0) {
        const d = drops.find(q => q.r <= 1);
        if (d) { d.x = tip.x; d.y = tip.y; d.vx = tip.vx * .5; d.vy = tip.vy * .5; d.age = 0; d.hold = 0; d.r = R * (.28 + Math.random() * .16); cd = .09 + Math.random() * .1; }
      }
      if (clicked) {
        clicked = false;
        const a0 = Math.random() * 6.283;
        for (let q = 0; q < 4; q++) {
          const d = drops.find(z => z.r <= 1); if (!d) break;
          const a = a0 + q * 1.5708 + (Math.random() - .5) * .7, v = 180 + Math.random() * 130;
          d.x = h.x; d.y = h.y; d.vx = Math.cos(a) * v; d.vy = Math.sin(a) * v;
          d.age = 0; d.hold = .1 + Math.random() * .08; d.r = R * (.2 + Math.random() * .1);
        }
      }
      
      const pull = .3 + 13 * (1 - ext) * (1 - ext);
      for (const d of drops) {
        if (d.r <= 1) { d.r = .5; d.x = h.x; d.y = h.y; continue; }
        d.age += dt;
        let bi = 0, bd = 1e12;
        for (let i = 0; i < M; i++) { const dx = P[i * 2] / dpr - d.x, dy = P[i * 2 + 1] / dpr - d.y, q = dx * dx + dy * dy; if (q < bd) { bd = q; bi = i; } }
        const held = d.hold > 0; if (held) d.hold -= dt;
        d.vx *= Math.exp(-(held ? 3 : 5) * dt); d.vy *= Math.exp(-(held ? 3 : 5) * dt);
        d.x += d.vx * dt; d.y += d.vy * dt;
        const k = held ? 0 : 1 - Math.exp(-pull * dt);
        d.x += (P[bi * 2] / dpr - d.x) * k; d.y += (P[bi * 2 + 1] / dpr - d.y) * k;
        const touching = !held && d.age > .08 && Math.sqrt(bd) * dpr < (d.r + Rr[bi]) * .9;
        d.r *= Math.exp(-(touching ? 16 : .35 / DROPS_LIFE) * dt);
      }

      for (let i = 0; i < B; i++) {
        let r = R * base[i];
        if (i) { const a = nodes[i - 1], st = Math.min(Math.hypot(nodes[i].x - a.x, nodes[i].y - a.y) * dpr / (R * 2.4), 1); r *= 1 - .5 * st; }
        rad[i] = Math.max(r, .5);
      }
      let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, k = 0;
      const wave = i => 1 + WAVE * Math.sin(i * .9 - t * 3) * i / (M - 1);
      const put = (x, y, r) => { P[k * 2] = x; P[k * 2 + 1] = y; Rr[k] = Math.max(r, .5); k++; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); };
      for (let j = 0; j < B - 1; j++) {
        const n0 = nodes[Math.max(j - 1, 0)], n1 = nodes[j], n2 = nodes[j + 1], n3 = nodes[Math.min(j + 2, B - 1)];
        const r0 = rad[Math.max(j - 1, 0)], r1 = rad[j], r2 = rad[j + 1], r3 = rad[Math.min(j + 2, B - 1)];
        for (let s = 0; s < S; s++) { const u = s / S;
          put(cr(n0.x, n1.x, n2.x, n3.x, u) * dpr, cr(n0.y, n1.y, n2.y, n3.y, u) * dpr, cr(r0, r1, r2, r3, u) * wave(k)); }
      }
      put(tip.x * dpr, tip.y * dpr, rad[B - 1]);
      for (const d of drops) put(d.x * dpr, d.y * dpr, d.r);
      S_[0] = 0;
      for (let i = 1; i < M; i++) S_[i] = S_[i - 1] + Math.hypot(P[i * 2] - P[i * 2 - 2], P[i * 2 + 1] - P[i * 2 - 1]);

      const hx = h.x * dpr, hy = h.y * dpr;
      for (let i = 0; i < M; i++) { const q = Math.min(Math.max((Math.hypot(P[i * 2] - hx, P[i * 2 + 1] - hy) / R - 1.4) / 2, 0), 1); WA[i] = q * q * (3 - 2 * q); }

      const pad = R * 3;
      x0 = Math.max(0, Math.floor(x0 - pad)); y0 = Math.max(0, Math.floor(y0 - pad));
      x1 = Math.min(W, Math.ceil(x1 + pad)); y1 = Math.min(H, Math.ceil(y1 + pad));

      gl.uniform2fv(uP, P); gl.uniform1fv(uR, Rr); gl.uniform2f(uRes, W, H);
      gl.uniform1f(uAA, dpr * .8); gl.uniform1f(uMelt, MELT); gl.uniform1f(uBump, BUMP); gl.uniform1f(uBreak, BREAK);
      gl.uniform1fv(uS, S_); gl.uniform1fv(uW, WA); gl.uniform1f(uStretch, ext); gl.uniform1f(uPh, ph); gl.uniform1f(uHead, R);

      gl.disable(gl.SCISSOR_TEST); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT);
      if (on && x1 > x0 && y1 > y0) {
        gl.enable(gl.SCISSOR_TEST); gl.scissor(x0, H - y1, x1 - x0, y1 - y0);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
      reqId = requestAnimationFrame(frame);
    }
    reqId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(reqId);
      window.removeEventListener('resize', fit);
      window.removeEventListener('pointermove', move, { capture: true });
      window.removeEventListener('mousemove', move, { capture: true });
      window.removeEventListener('pointerdown', () => { press = .7; clicked = true; }, true);
      window.removeEventListener('pointerup', () => press = 1, true);
      document.documentElement.removeEventListener('mouseleave', onMouseLeave);
      document.documentElement.removeEventListener('mouseenter', onMouseEnter);
    }
  }, [])

  return <canvas id="goo" ref={canvasRef}></canvas>
}
