import { useEffect, useRef } from 'react'
import * as THREE from 'three'

/*
  Tech planet for the right column of the hero. Labels ride three almost-flat
  orbital rings; the camera looks down on them slightly, so they read as ellipses.
  Drag (or arrow keys) spins the whole scene; it keeps a slow drift after.
*/

const RINGS = [
  {
    r: 1.4, tiltX: 1.5, tiltZ: -0.1, speed: 0.18, mode: null, color: '#7dd3fc',
    items: [
      { name: 'Python', badge: 'py', color: '#fcd34d', modes: ['ai', 'fs'], tier: 1 },
      { name: 'JavaScript', badge: 'js', color: '#fde047', modes: ['fs'], tier: 2 },
      { name: 'SQL', badge: 'sql', color: '#5eead4', modes: ['fs'], tier: 2 },
      { name: 'Docker', badge: 'dk', color: '#60a5fa', modes: ['ai', 'fs'], tier: 2 },
    ],
  },
  {
    r: 1.75, tiltX: 1.62, tiltZ: 0.08, speed: -0.12, mode: 'ai', color: '#c4b5fd',
    items: [
      { name: 'LangChain', badge: 'lc', color: '#c4b5fd', modes: ['ai'], tier: 1 },
      { name: 'PyTorch', badge: 'pt', color: '#fb923c', modes: ['ai'], tier: 1 },
      { name: 'OpenAI', badge: 'ai', color: '#a78bfa', modes: ['ai'], tier: 1 },
      { name: 'Hugging Face', badge: 'hf', color: '#fcd34d', modes: ['ai'], tier: 2 },
      { name: 'RAG', badge: 'rag', color: '#f0abfc', modes: ['ai'], tier: 1 },
    ],
  },
  {
    r: 2.05, tiltX: 1.55, tiltZ: -0.04, speed: 0.08, mode: 'fs', color: '#f9a8d4',
    items: [
      { name: 'React', badge: 're', color: '#93c5fd', modes: ['fs'], tier: 1 },
      { name: 'Next.js', badge: 'nx', color: '#e2e8f0', modes: ['fs'], tier: 1 },
      { name: 'FastAPI', badge: 'api', color: '#5eead4', modes: ['ai', 'fs'], tier: 1 },
      { name: 'AWS', badge: 'aws', color: '#fdba74', modes: ['fs'], tier: 2 },
      { name: 'Node.js', badge: 'nd', color: '#86efac', modes: ['fs'], tier: 2 },
    ],
  },
]

const NOISE = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.0-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;vec4 s1=floor(b1)*2.0+1.0;vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`

const PLANET_VERT = /* glsl */ `
uniform float uTime;
varying vec3 vNormal; varying vec3 vView; varying float vH;
${NOISE}
float height(vec3 p){
  float n = snoise(p * 1.35 + vec3(uTime * 0.16));
  n += 0.45 * snoise(p * 2.8 - vec3(uTime * 0.22));
  return n;
}
vec3 displace(vec3 p){ return p * (1.0 + 0.16 * height(p)); }
void main(){
  vec3 p = normalize(position);
  vec3 t = normalize(cross(p, abs(p.y) < 0.99 ? vec3(0.0,1.0,0.0) : vec3(1.0,0.0,0.0)));
  vec3 b = cross(p, t);
  float e = 0.02;
  vec3 d0 = displace(p);
  vec3 d1 = displace(normalize(p + t * e));
  vec3 d2 = displace(normalize(p + b * e));
  vec3 n = normalize(cross(d1 - d0, d2 - d0));
  if (dot(n, p) < 0.0) n = -n;
  vH = height(p);
  vec4 mv = modelViewMatrix * vec4(d0, 1.0);
  vView = normalize(-mv.xyz);
  vNormal = normalize(normalMatrix * n);
  gl_Position = projectionMatrix * mv;
}`

const PLANET_FRAG = /* glsl */ `
uniform vec3 uDeep; uniform vec3 uMid; uniform vec3 uPeak; uniform vec3 uRim;
varying vec3 vNormal; varying vec3 vView; varying float vH;
void main(){
  vec3 n = normalize(vNormal);
  vec3 L = normalize(vec3(-0.5, 0.7, 0.85));
  float diff = max(dot(n, L), 0.0);
  float h = clamp(vH * 0.5 + 0.5, 0.0, 1.0);
  vec3 base = mix(uDeep, uMid, smoothstep(0.12, 0.58, h));
  base = mix(base, uPeak, smoothstep(0.6, 0.95, h));
  vec3 col = base * (0.3 + 0.95 * diff);
  float spec = pow(max(dot(reflect(-L, n), vView), 0.0), 30.0);
  col += vec3(1.0, 0.9, 1.0) * spec * 0.5;
  float fres = pow(1.0 - max(dot(n, vView), 0.0), 2.5);
  col += uRim * fres * 1.1;
  gl_FragColor = vec4(col, 1.0);
}`

const ATMO_VERT = /* glsl */ `
varying vec3 vN; varying vec3 vV;
void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }`
const ATMO_FRAG = /* glsl */ `
uniform vec3 uRim; varying vec3 vN; varying vec3 vV;
void main(){ float f = pow(1.0 - abs(dot(normalize(vN), vV)), 3.6); gl_FragColor = vec4(uRim * f * 0.5, f * 0.5); }`

const PALETTES = {
  ai: { deep: '#14081f', mid: '#6d28d9', peak: '#f0abfc', rim: '#67e8f9' },
  fs: { deep: '#041820', mid: '#0e7490', peak: '#a5f3fc', rim: '#e9d5ff' },
}

const ALL = RINGS.flatMap((r) => r.items)

export default function TechPlanet({ mode }) {
  const wrapRef = useRef(null)
  const hintRef = useRef(null)
  const chipRefs = useRef([])
  const modeRef = useRef(mode)
  useEffect(() => { modeRef.current = mode }, [mode])

  useEffect(() => {
    const wrap = wrapRef.current
    const hint = hintRef.current
    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    } catch {
      wrap.classList.add('no-webgl')
      return
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))
    renderer.setClearColor(0x000000, 0)
    const canvas = renderer.domElement
    canvas.className = 'planet-canvas'
    wrap.prepend(canvas)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100)
    const world = new THREE.Group()
    scene.add(world)

    const pal = PALETTES[modeRef.current] || PALETTES.ai
    const uniforms = {
      uTime: { value: 0 },
      uDeep: { value: new THREE.Color(pal.deep) },
      uMid: { value: new THREE.Color(pal.mid) },
      uPeak: { value: new THREE.Color(pal.peak) },
      uRim: { value: new THREE.Color(pal.rim) },
    }
    const planet = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1, 28),
      new THREE.ShaderMaterial({ uniforms, vertexShader: PLANET_VERT, fragmentShader: PLANET_FRAG })
    )
    world.add(planet)

    const atmo = new THREE.Mesh(
      new THREE.SphereGeometry(1.2, 48, 48),
      new THREE.ShaderMaterial({
        uniforms: { uRim: uniforms.uRim },
        vertexShader: ATMO_VERT,
        fragmentShader: ATMO_FRAG,
        side: THREE.BackSide,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    )
    world.add(atmo)

    const ringObjs = RINGS.map((ring) => {
      const g = new THREE.Group()
      g.rotation.x = ring.tiltX
      g.rotation.z = ring.tiltZ
      const pts = []
      for (let i = 0; i <= 160; i++) {
        const t = (i / 160) * Math.PI * 2
        pts.push(new THREE.Vector3(Math.cos(t) * ring.r, Math.sin(t) * ring.r, 0))
      }
      const mat = new THREE.LineBasicMaterial({ color: ring.color, transparent: true, opacity: 0.95 })
      g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), mat))
      const moon = new THREE.Mesh(
        new THREE.SphereGeometry(0.045, 16, 16),
        new THREE.MeshBasicMaterial({ color: ring.color })
      )
      const glow = new THREE.Sprite(new THREE.SpriteMaterial({
        map: glowTexture(),
        color: ring.color,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }))
      glow.scale.set(0.4, 0.4, 1)
      moon.add(glow)
      g.add(moon)
      world.add(g)
      return { g, mat, moon, r: ring.r, speed: ring.speed }
    })

    const starGeo = new THREE.BufferGeometry()
    const sp = []
    const sc = []
    for (let i = 0; i < 200; i++) {
      sp.push((Math.random() - 0.5) * 16, (Math.random() - 0.5) * 9, -2 - Math.random() * 7)
      const pick = Math.random()
      if (pick < 0.12) sc.push(1, 0.45, 0.55)
      else if (pick < 0.28) sc.push(0.55, 0.75, 1)
      else sc.push(0.86, 0.84, 0.95)
    }
    starGeo.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3))
    starGeo.setAttribute('color', new THREE.Float32BufferAttribute(sc, 3))
    const starMat = new THREE.PointsMaterial({
      size: 1.4, sizeAttenuation: false, vertexColors: true,
      transparent: true, opacity: 0.7, depthWrite: false,
    })
    scene.add(new THREE.Points(starGeo, starMat))

    let W = 1
    let H = 1
    // Width needed: the outer orbit (+ a little room for its labels).
    // Height needed: the planet (+ its bumps and glow) and the orbits' near side.
    const NEED_W = 2 * 2.05 * 0.92   // let the outer orbit's ends run just past the column, like the design
    const NEED_H = 3.15   // planet + glow, plus the front of the outer orbit, which swings lower
    // On narrow screens (phones) fit only the inner orbits: the outer one may run off the sides,
    // otherwise the planet would shrink to a dot
    const NEED_W_NARROW = 2 * 1.4 + 1.2
    const fit = () => {
      W = Math.max(1, wrap.clientWidth)
      H = Math.max(1, wrap.clientHeight)
      renderer.setSize(W, H, false)
      camera.aspect = W / H
      const tan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
      const needW = camera.aspect < 0.6 ? NEED_W_NARROW : NEED_W
      const dist = Math.max(NEED_H / (2 * tan), needW / (2 * tan * camera.aspect))
      camera.position.set(0, -0.22, dist)   // aim a bit low: the orbits' near side hangs below the planet
      camera.lookAt(0, -0.22, 0)
      camera.updateProjectionMatrix()
      if (hint) {
        hint.style.left = '50%'
        hint.style.top = `${H - 8}px`
      }
    }
    fit()

    let alive = true
    const ro = new ResizeObserver(() => { if (alive) { fit(); render(0.016) } })
    ro.observe(wrap)

    let yaw = 0.35
    // rings lie (almost) flat; looking down on them by `pitch` is what opens them into ellipses
    const REST_PITCH = 0.27
    let pitch = REST_PITCH
    let velY = 0
    let velP = 0
    let dragging = false
    let lastX = 0
    let lastY = 0
    let lastMove = 0

    const endDrag = () => {
      dragging = false
      wrap.classList.remove('is-dragging')
    }
    const onDown = (e) => {
      if (e.button != null && e.button !== 0) return
      dragging = true
      lastX = e.clientX
      lastY = e.clientY
      lastMove = performance.now()
      velY = 0
      velP = 0
      wrap.classList.add('is-dragging')
      wrap.setPointerCapture?.(e.pointerId)
    }
    const onMove = (e) => {
      if (!dragging) return
      const now = performance.now()
      const dtMove = Math.max(0.008, (now - lastMove) / 1000)
      lastMove = now
      const dx = e.clientX - lastX
      const dy = e.clientY - lastY
      lastX = e.clientX
      lastY = e.clientY
      const sens = 0.0058
      yaw += dx * sens
      pitch = THREE.MathUtils.clamp(pitch + dy * sens * 0.7, 0.1, 0.42)
      velY = (dx * sens) / dtMove
      velP = (dy * sens * 0.7) / dtMove
    }
    const onKey = (e) => {
      const step = e.shiftKey ? 0.45 : 0.25
      if (e.key === 'ArrowLeft') { yaw -= step; velY = -step * 2; e.preventDefault() }
      else if (e.key === 'ArrowRight') { yaw += step; velY = step * 2; e.preventDefault() }
      else if (e.key === 'ArrowUp') { pitch = THREE.MathUtils.clamp(pitch - step * 0.55, 0.1, 0.42); e.preventDefault() }
      else if (e.key === 'ArrowDown') { pitch = THREE.MathUtils.clamp(pitch + step * 0.55, 0.1, 0.42); e.preventDefault() }
    }
    wrap.addEventListener('pointerdown', onDown)
    wrap.addEventListener('pointermove', onMove)
    wrap.addEventListener('pointerup', endDrag)
    wrap.addEventListener('pointercancel', endDrag)
    wrap.addEventListener('keydown', onKey)

    let visible = true
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
    io.observe(wrap)

    const v = new THREE.Vector3()
    const center = new THREE.Vector3()
    const target = { deep: new THREE.Color(), mid: new THREE.Color(), peak: new THREE.Color(), rim: new THREE.Color() }
    let time = 0
    let applied = ''
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    function render(dt) {
      const motion = reduce ? 0 : 1
      time += dt * motion
      uniforms.uTime.value = time
      planet.rotation.y += dt * 0.1 * motion

      if (!dragging) {
        yaw += velY * dt + 0.12 * dt * motion
        pitch += velP * dt
        const decay = Math.exp(-2.4 * dt)
        velY *= decay
        velP *= decay
        pitch += (REST_PITCH - pitch) * (1 - Math.exp(-0.5 * dt))
        pitch = THREE.MathUtils.clamp(pitch, 0.1, 0.42)
      }

      world.rotation.y = yaw
      world.rotation.x = pitch

      const p = PALETTES[modeRef.current] || PALETTES.ai
      const k = Math.min(1, dt * 3)
      uniforms.uDeep.value.lerp(target.deep.set(p.deep), k)
      uniforms.uMid.value.lerp(target.mid.set(p.mid), k)
      uniforms.uPeak.value.lerp(target.peak.set(p.peak), k)
      uniforms.uRim.value.lerp(target.rim.set(p.rim), k)

      if (applied !== modeRef.current) {
        applied = modeRef.current
        let i = 0
        RINGS.forEach((ring) => {
          ring.items.forEach((item) => {
            const el = chipRefs.current[i++]
            if (!el) return
            const on = item.modes.includes(applied)
            el.classList.toggle('is-hot', on && item.tier === 1)
            el.classList.toggle('is-quiet', !on)
          })
        })
      }

      world.updateMatrixWorld(true)
      center.set(0, 0, 0).applyMatrix4(world.matrixWorld)
      const camDist = camera.position.distanceTo(center)
      const pr = (1.12 / (camDist * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)))) * (H / 2)
      center.project(camera)
      const cx = (center.x * 0.5 + 0.5) * W
      const cy = (-center.y * 0.5 + 0.5) * H
      const boxScale = THREE.MathUtils.clamp(Math.min(W / 760, H / 340), 0.72, 1)

      let c = 0
      RINGS.forEach((ring, ri) => {
        const { g, mat, moon } = ringObjs[ri]
        const ringOn = ring.mode === null || ring.mode === modeRef.current
        mat.opacity += ((ringOn ? 0.95 : 0.4) - mat.opacity) * k   // orbit lines: clearly visible, the inactive mode's ring still readable
        const mt = time * ring.speed * 1.5 + ri
        moon.position.set(Math.cos(mt) * ring.r, Math.sin(mt) * ring.r, 0)
        moon.visible = ringOn

        ring.items.forEach((item, i) => {
          const el = chipRefs.current[c++]
          if (!el) return
          // Sit on the ring, evenly spaced, drifting with ring speed
          const t = time * ring.speed + (i / ring.items.length) * Math.PI * 2 + ri * 0.85
          v.set(Math.cos(t) * ring.r, Math.sin(t) * ring.r, 0).applyMatrix4(g.matrixWorld)
          const dist = camera.position.distanceTo(v)
          v.project(camera)
          const x = (v.x * 0.5 + 0.5) * W
          const y = (-v.y * 0.5 + 0.5) * H
          const behind = dist > camDist && Math.hypot(x - cx, y - cy) < pr
          const depth = THREE.MathUtils.clamp((camDist + ring.r - dist) / (2 * ring.r), 0, 1)
          const on = item.modes.includes(modeRef.current)
          const s = (0.82 + depth * 0.22) * (item.tier === 1 ? 1 : 0.9) * boxScale
          let o = (0.5 + depth * 0.5) * (on ? 1 : 0.6) * (ringOn ? 1 : 0.75)
          if (behind) o = Math.min(o, 0.1)
          el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -50%) scale(${s.toFixed(3)})`
          el.style.opacity = o.toFixed(3)
          el.style.zIndex = behind ? '0' : String(2 + Math.round(depth * 10))
        })
      })

      starMat.opacity = 0.5 + Math.sin(time * 1.2) * 0.12 * motion
      renderer.render(scene, camera)
    }

    let raf
    let last = performance.now()
    const frame = (now) => {
      raf = requestAnimationFrame(frame)
      if (!visible || document.hidden) { last = now; return }
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      render(dt)
    }
    render(0.016)
    raf = requestAnimationFrame(frame)

    return () => {
      alive = false
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      wrap.removeEventListener('pointerdown', onDown)
      wrap.removeEventListener('pointermove', onMove)
      wrap.removeEventListener('pointerup', endDrag)
      wrap.removeEventListener('pointercancel', endDrag)
      wrap.removeEventListener('keydown', onKey)
      scene.traverse((o) => { o.geometry?.dispose?.(); o.material?.dispose?.() })
      _glow?.dispose()
      _glow = null
      renderer.dispose()
      canvas.remove()
    }
  }, [])

  let idx = 0
  return (
    <div
      className="planet"
      ref={wrapRef}
      role="group"
      tabIndex={0}
      aria-label={`Tech stack globe. Drag to spin. ${ALL.map((t) => t.name).join(', ')}.`}
    >
      {RINGS.flatMap((ring) => ring.items.map((item) => {
        const i = idx++
        return (
          <span
            key={item.name}
            className="planet-chip"
            ref={(el) => { chipRefs.current[i] = el }}
            style={{ '--c': item.color }}
            aria-hidden="true"
          >
            <b>{item.badge}</b>{item.name}
          </span>
        )
      }))}
      <p className="planet-hint" ref={hintRef}>Drag to spin</p>
    </div>
  )
}

let _glow
function glowTexture() {
  if (_glow) return _glow
  const c = document.createElement('canvas')
  c.width = c.height = 64
  const g = c.getContext('2d')
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32)
  grd.addColorStop(0, 'rgba(255,255,255,1)')
  grd.addColorStop(0.28, 'rgba(255,255,255,.4)')
  grd.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = grd
  g.fillRect(0, 0, 64, 64)
  _glow = new THREE.CanvasTexture(c)
  return _glow
}
