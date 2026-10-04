import React, { useRef } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useVideoTexture } from '@react-three/drei'

const TRAIL_LENGTH = 16;

const TrailShaderMaterial = {
  uniforms: {
    uTexture: { value: null },
    uTrail: { value: new Array(TRAIL_LENGTH).fill(new THREE.Vector2(0.5, 0.5)) },
    uTime: { value: 0 },
    uHover: { value: 0 },
    uResolution: { value: new THREE.Vector2(1, 1) }
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform sampler2D uTexture;
    uniform vec2 uTrail[${TRAIL_LENGTH}];
    uniform float uTime;
    uniform float uHover;
    uniform vec2 uResolution;
    varying vec2 vUv;

    void main() {
      vec2 uv = vUv;
      vec2 aspect = vec2(uResolution.x / uResolution.y, 1.0);
      
      vec2 distortion = vec2(0.0);
      
      for(int i = 0; i < ${TRAIL_LENGTH}; i++) {
        float age = float(i) / float(${TRAIL_LENGTH});
        float weight = 1.0 - age;
        
        vec2 trailPos = uTrail[i];
        vec2 d = (uv - trailPos) * aspect;
        float dist = length(d);
        
        float effect = smoothstep(0.15, 0.0, dist) * weight;
        
        // 6.5x intensity = ~0.0217
        float wave = sin(dist * 20.0 - uTime * 8.0 - age * 5.0) * 0.0217;
        
        distortion += normalize(d + 0.0001) * wave * effect;
      }
      
      vec2 distortedUv = uv + (distortion * uHover);
      
      // Object-fit cover logic inside the shader
      float videoAspect = 16.0 / 9.0;
      float canvasAspect = uResolution.x / uResolution.y;
      
      vec2 coverUv = distortedUv - 0.5;
      
      if (canvasAspect > videoAspect) {
        // Canvas is wider, crop top/bottom
        coverUv.y *= videoAspect / canvasAspect;
      } else {
        // Canvas is taller, crop sides
        coverUv.x *= canvasAspect / videoAspect;
      }
      
      coverUv += 0.5;
      
      // Zoom in 2% to hide video file edge artifacts
      coverUv = (coverUv - 0.5) * 0.98 + 0.5;
      
      // Clamp to prevent smearing if pulled offscreen
      coverUv = clamp(coverUv, 0.0, 1.0);
      
      vec4 color = texture2D(uTexture, coverUv);
      gl_FragColor = color;
    }
  `
}

function Scene({ videoUrl }) {
  const meshRef = useRef()
  const materialRef = useRef()
  const texture = useVideoTexture(videoUrl)
  
  const { size } = useThree()
  
  const trail = useRef(new Array(TRAIL_LENGTH).fill().map(() => new THREE.Vector2(0.5, 0.5)))
  const targetMouse = useRef(new THREE.Vector2(0.5, 0.5))
  const hover = useRef(0)
  const targetHover = useRef(0)

  useFrame((state, delta) => {
    if (materialRef.current) {
      for (let i = TRAIL_LENGTH - 1; i > 0; i--) {
        trail.current[i].lerp(trail.current[i - 1], 0.4)
      }
      
      const normalizedMouseX = (state.pointer.x + 1) / 2;
      const normalizedMouseY = (state.pointer.y + 1) / 2;
      targetMouse.current.set(normalizedMouseX, normalizedMouseY);
      
      trail.current[0].lerp(targetMouse.current, 0.3)
      hover.current = THREE.MathUtils.lerp(hover.current, targetHover.current, 0.1)
      
      materialRef.current.uniforms.uTrail.value = trail.current
      materialRef.current.uniforms.uTime.value += delta
      materialRef.current.uniforms.uHover.value = hover.current
      materialRef.current.uniforms.uResolution.value.set(size.width, size.height)
    }
  })

  return (
    <mesh
      ref={meshRef}
      onPointerEnter={() => { targetHover.current = 1 }}
      onPointerLeave={() => { targetHover.current = 0 }}
    >
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={TrailShaderMaterial.vertexShader}
        fragmentShader={TrailShaderMaterial.fragmentShader}
        uniforms={{
          ...TrailShaderMaterial.uniforms,
          uTexture: { value: texture }
        }}
        depthWrite={false}
        depthTest={false}
      />
    </mesh>
  )
}

export default function HeroLiquidVideo({ videoUrl = "/hero-video.mp4" }) {
  return (
    <div 
      style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0, zIndex: 0, overflow: 'hidden' }}
      onMouseEnter={() => document.documentElement.classList.add('hide-goo-cursor')}
      onMouseLeave={() => document.documentElement.classList.remove('hide-goo-cursor')}
    >
      <Canvas
        orthographic
        camera={{ position: [0, 0, 1], left: -1, right: 1, top: 1, bottom: -1 }}
        style={{ width: '100%', height: '100%', pointerEvents: 'auto' }}
        resize={{ offsetSize: true }}
      >
        <Scene videoUrl={videoUrl} />
      </Canvas>
    </div>
  )
}
