import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import {
  Environment,
  Float,
  MeshDistortMaterial,
  RoundedBox,
  Sparkles,
  Stars,
  Text,
  useTexture,
} from '@react-three/drei'
import { Bloom, DepthOfField, EffectComposer, Noise, Vignette } from '@react-three/postprocessing'
import * as THREE from 'three'

const SCENE_COLORS = {
  base: '#070a14',
  fog: '#050811',
}

function clamp(value, min = 0, max = 1) {
  return Math.max(min, Math.min(max, value))
}

function visibility(progress, center, spread = 0.22) {
  const value = 1 - Math.abs(progress - center) / spread
  return clamp(value)
}

function pseudoRandom(seed) {
  const value = Math.sin(seed * 12.9898) * 43758.5453
  return value - Math.floor(value)
}

function CameraRig({ progress, activeProject, activeAchievement }) {
  const { camera } = useThree()
  const mouse = useRef({ x: 0, y: 0 })
  const lookAt = useMemo(() => new THREE.Vector3(), [])
  const position = useMemo(() => new THREE.Vector3(), [])

  useEffect(() => {
    const onMouseMove = (event) => {
      mouse.current.x = (event.clientX / window.innerWidth) * 2 - 1
      mouse.current.y = (event.clientY / window.innerHeight) * 2 - 1
    }

    window.addEventListener('mousemove', onMouseMove)
    return () => window.removeEventListener('mousemove', onMouseMove)
  }, [])

  useFrame((state) => {
    const time = state.clock.getElapsedTime()
    const cinematicX = Math.sin(progress * Math.PI * 1.9) * 2.25
    const cinematicY = 1.25 + Math.sin(progress * Math.PI * 3 + time * 0.25) * 0.38
    const cinematicZ = 7.6 - progress * 7.1

    position.set(
      cinematicX + mouse.current.x * 0.65,
      cinematicY - mouse.current.y * 0.45,
      cinematicZ,
    )

    lookAt.set(0, 0.2, -3.4 - progress * 10)

    if (activeProject) {
      position.set(
        activeProject.position[0] * 0.63,
        activeProject.position[1] + 0.9,
        activeProject.position[2] + 3.5,
      )
      lookAt.set(
        activeProject.position[0],
        activeProject.position[1] + 0.1,
        activeProject.position[2],
      )
    }

    if (activeAchievement) {
      position.set(
        activeAchievement.position[0] * 0.58,
        activeAchievement.position[1] + 0.7,
        activeAchievement.position[2] + 2.9,
      )
      lookAt.set(
        activeAchievement.position[0],
        activeAchievement.position[1],
        activeAchievement.position[2],
      )
    }

    camera.position.lerp(position, activeProject || activeAchievement ? 0.06 : 0.04)
    camera.lookAt(lookAt)
  })

  return null
}

function HeroArtifact({ progress }) {
  const ref = useRef(null)
  const profileTexture = useTexture('/profile.png')

  useFrame((state) => {
    if (!ref.current) {
      return
    }
    const time = state.clock.getElapsedTime()
    ref.current.rotation.x = Math.sin(time * 0.22) * 0.2
    ref.current.rotation.y += 0.0045
    ref.current.position.y = 0.55 + Math.sin(time * 0.65) * 0.18
    ref.current.position.z = -1.25 - progress * 1.65
  })

  return (
    <Float speed={1.2} floatIntensity={0.6} rotationIntensity={0.25}>
      <group ref={ref}>
        <mesh castShadow receiveShadow>
          <icosahedronGeometry args={[1.05, 5]} />
          <MeshDistortMaterial
            color="#8a7cff"
            emissive="#5ec9ff"
            emissiveIntensity={0.5}
            roughness={0.15}
            metalness={0.9}
            distort={0.37}
            speed={1.8}
          />
        </mesh>
        <mesh scale={1.6}>
          <torusGeometry args={[1.3, 0.03, 28, 120]} />
          <meshStandardMaterial color="#ff4cc3" emissive="#ff4cc3" emissiveIntensity={2.2} />
        </mesh>

        <mesh position={[2.15, 1.3, 0.5]}>
          <circleGeometry args={[0.68, 64]} />
          <meshStandardMaterial
            map={profileTexture}
            transparent
            emissive="#59deff"
            emissiveIntensity={1.1}
            metalness={0.15}
            roughness={0.2}
          />
        </mesh>

        <mesh position={[2.15, 1.3, 0.52]}>
          <ringGeometry args={[0.71, 0.82, 64]} />
          <meshBasicMaterial color="#8d6dff" />
        </mesh>

        <Text
          position={[0.1, -2.2, 0.4]}
          fontSize={0.28}
          color="#eaf3ff"
          anchorX="center"
          anchorY="middle"
          maxWidth={6}
        >
          Hi, I am NAIKSHAEB - I build immersive digital experiences
        </Text>
      </group>
    </Float>
  )
}

function AchievementCard({ achievement, progress, onSelect, onHover }) {
  const card = useRef(null)
  const [hovered, setHovered] = useState(false)

  useFrame((state) => {
    if (!card.current) {
      return
    }

    const baseVisibility = visibility(progress, 0.47, 0.24)
    const hoverLift = hovered ? 0.28 : 0
    const hoverRotate = hovered ? 0.2 : 0.04

    card.current.position.y =
      achievement.position[1] +
      hoverLift +
      Math.sin(state.clock.elapsedTime * 0.85 + achievement.position[0]) * 0.08
    card.current.rotation.y = THREE.MathUtils.lerp(card.current.rotation.y, hoverRotate, 0.1)
    card.current.rotation.x = THREE.MathUtils.lerp(card.current.rotation.x, hovered ? -0.12 : -0.04, 0.1)
    card.current.visible = baseVisibility > 0.02
  })

  return (
    <group ref={card} position={achievement.position}>
      <Float speed={1.2} floatIntensity={0.32} rotationIntensity={0.18}>
        <RoundedBox
          args={[2.35, 1.35, 0.1]}
          radius={0.09}
          smoothness={6}
          castShadow
          onPointerOver={() => {
            if (!hovered) {
              onHover()
            }
            setHovered(true)
          }}
          onPointerOut={() => setHovered(false)}
          onClick={() => onSelect(achievement)}
        >
          <meshStandardMaterial
            color="#121a34"
            emissive={achievement.accent}
            emissiveIntensity={hovered ? 1.05 : 0.44}
            metalness={0.66}
            roughness={0.25}
          />
        </RoundedBox>
      </Float>

      <Text position={[0, 0.26, 0.08]} fontSize={0.2} anchorX="center" color="#f4f8ff">
        {achievement.title}
      </Text>
      <Text position={[0, -0.12, 0.08]} fontSize={0.16} anchorX="center" color={achievement.accent}>
        {achievement.year}
      </Text>
      <Text
        position={[0, -0.44, 0.08]}
        fontSize={0.11}
        maxWidth={1.9}
        anchorX="center"
        color="rgba(226,236,255,0.88)"
      >
        {achievement.description}
      </Text>
    </group>
  )
}

function AchievementsTimeline({ progress, achievements, onSelectAchievement, onAchievementHover }) {
  return (
    <group position={[0, 0, -5.4]}>
      {achievements.map((achievement) => (
        <AchievementCard
          key={achievement.id}
          achievement={achievement}
          progress={progress}
          onSelect={onSelectAchievement}
          onHover={onAchievementHover}
        />
      ))}
    </group>
  )
}

function AboutPanels({ progress }) {
  const groupOpacity = visibility(progress, 0.34, 0.24)

  return (
    <group position={[0, 0.25, -8.7]}>
      {[
        [-2.25, 0.9, 0.3],
        [0, 0, 0],
        [2.25, -0.8, 0.4],
      ].map((position, index) => (
        <Float
          key={position.join('-')}
          speed={1 + index * 0.18}
          floatIntensity={0.4}
          rotationIntensity={0.2}
          position={position}
        >
          <RoundedBox args={[2.15, 1.35, 0.08]} radius={0.08} smoothness={6}>
            <meshStandardMaterial
              color={index === 1 ? '#1f2340' : '#171b33'}
              emissive={index === 1 ? '#57d8ff' : '#8a68ff'}
              emissiveIntensity={0.25 + index * 0.08}
              transparent
              opacity={groupOpacity}
              metalness={0.6}
              roughness={0.25}
            />
          </RoundedBox>
        </Float>
      ))}
    </group>
  )
}

function ContactCore({ progress }) {
  const coreVisibility = visibility(progress, 0.9, 0.2)

  return (
    <group position={[0, -0.55, -18.5]}>
      <mesh>
        <torusKnotGeometry args={[1.1, 0.22, 220, 24]} />
        <meshStandardMaterial
          color="#3a3360"
          emissive="#71d9ff"
          emissiveIntensity={coreVisibility * 1.8}
          metalness={0.82}
          roughness={0.2}
        />
      </mesh>
      <Text
        position={[0, -2.1, 0.3]}
        fontSize={0.45}
        color="#e8f4ff"
        anchorX="center"
        anchorY="middle"
        fillOpacity={coreVisibility}
      >
        sumeetnaik2005@gmail.com
      </Text>
    </group>
  )
}

function ProjectCard({ project, progress, isActive, onSelect, onHover, onHoverOut }) {
  const card = useRef(null)
  const [hovered, setHovered] = useState(false)

  const texture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 1024
    canvas.height = 1024
    const context = canvas.getContext('2d')

    const gradient = context.createLinearGradient(0, 0, canvas.width, canvas.height)
    gradient.addColorStop(0, project.color)
    gradient.addColorStop(1, '#030611')
    context.fillStyle = gradient
    context.fillRect(0, 0, canvas.width, canvas.height)

    context.fillStyle = 'rgba(255,255,255,0.08)'
    for (let i = 0; i < 80; i += 1) {
      const seed = i + project.id.length
      const x = pseudoRandom(seed + 0.31) * canvas.width
      const y = pseudoRandom(seed + 0.77) * canvas.height
      const size = pseudoRandom(seed + 1.93) * 3 + 1
      context.beginPath()
      context.arc(x, y, size, 0, Math.PI * 2)
      context.fill()
    }

    context.fillStyle = 'rgba(255,255,255,0.92)'
    context.font = '600 82px Montserrat, sans-serif'
    context.fillText(project.title, 72, 140)

    context.fillStyle = 'rgba(232,243,255,0.82)'
    context.font = '500 40px Space Grotesk, sans-serif'
    context.fillText(project.subtitle, 72, 210)

    const created = new THREE.CanvasTexture(canvas)
    created.colorSpace = THREE.SRGBColorSpace
    created.anisotropy = 4
    return created
  }, [project])

  useEffect(() => {
    return () => texture.dispose()
  }, [texture])

  useFrame((state) => {
    if (!card.current) {
      return
    }

    const baseVisibility = visibility(progress, 0.64, 0.27)
    const pulse = Math.sin(state.clock.elapsedTime * 2.2 + project.position[0]) * 0.02
    const targetScale = hovered ? 1.08 : 1
    card.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.12)
    card.current.rotation.y = THREE.MathUtils.lerp(
      card.current.rotation.y,
      hovered ? 0.17 : pulse,
      0.1,
    )
    card.current.rotation.x = THREE.MathUtils.lerp(card.current.rotation.x, hovered ? -0.07 : 0.04, 0.1)
    card.current.position.y = project.position[1] + Math.sin(state.clock.elapsedTime * 0.8 + project.position[0]) * 0.1
    card.current.visible = baseVisibility > 0.02
  })

  const emitHover = () => {
    if (!hovered) {
      onHover()
    }
    setHovered(true)
    onHover(project.id)
  }

  const clearHover = () => {
    setHovered(false)
    onHoverOut()
  }

  return (
    <group ref={card} position={project.position}>
      <RoundedBox
        args={[2.5, 1.6, 0.1]}
        radius={0.09}
        smoothness={6}
        castShadow
        onPointerOver={emitHover}
        onPointerOut={clearHover}
        onClick={() => onSelect(project)}
      >
        <meshStandardMaterial
          map={texture}
          emissive={project.accent}
          emissiveIntensity={hovered || isActive ? 0.8 : 0.18}
          metalness={0.55}
          roughness={0.3}
        />
      </RoundedBox>
      <Text
        position={[0, -1.2, 0.08]}
        fontSize={0.26}
        anchorX="center"
        color="#eff6ff"
        fillOpacity={hovered || isActive ? 1 : 0.78}
      >
        {project.title}
      </Text>

      <Text position={[0, -1.56, 0.08]} fontSize={0.12} anchorX="center" color={project.accent}>
        {project.tags.join(' • ')}
      </Text>
    </group>
  )
}

function ProjectsCluster({ progress, projects, activeProjectId, onSelect, onHover, onHoverOut }) {
  return (
    <group position={[0, 0, -12.4]}>
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          project={project}
          progress={progress}
          isActive={project.id === activeProjectId}
          onSelect={onSelect}
          onHover={onHover}
          onHoverOut={onHoverOut}
        />
      ))}
    </group>
  )
}

export default function SceneExperience({
  progress,
  projects,
  achievements,
  activeProject,
  activeAchievement,
  onSelectProject,
  onSelectAchievement,
  onAchievementHover,
  onProjectHover,
  onProjectHoverOut,
}) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 1.2, 7.6], fov: 42, near: 0.1, far: 100 }}
      shadows
      gl={{ antialias: true, powerPreference: 'high-performance' }}
    >
      <Suspense fallback={null}>
        <color attach="background" args={[SCENE_COLORS.base]} />
        <fog attach="fog" args={[SCENE_COLORS.fog, 12, 32]} />

        <CameraRig progress={progress} activeProject={activeProject} activeAchievement={activeAchievement} />

        <ambientLight intensity={0.22} />
        <hemisphereLight intensity={0.6} groundColor="#080d18" color="#94d7ff" />
        <directionalLight
          position={[4, 7, 2]}
          intensity={1.4}
          color="#7ae1ff"
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <pointLight position={[-3, 1.2, -4]} intensity={1.6} color="#ff4bcf" />

        <Environment preset="night" />

        <Stars radius={160} depth={80} count={6500} factor={4.2} saturation={0.4} fade speed={0.8} />
        <Sparkles count={120} scale={[20, 10, 24]} size={2} speed={0.22} color="#7bdfff" />

        <HeroArtifact progress={progress} />
        <AboutPanels progress={progress} />
        <AchievementsTimeline
          progress={progress}
          achievements={achievements}
          onSelectAchievement={onSelectAchievement}
          onAchievementHover={onAchievementHover}
        />
        <ProjectsCluster
          progress={progress}
          projects={projects}
          activeProjectId={activeProject?.id}
          onSelect={onSelectProject}
          onHover={onProjectHover}
          onHoverOut={onProjectHoverOut}
        />
        <ContactCore progress={progress} />

        <EffectComposer>
          <Bloom intensity={1.25} luminanceThreshold={0.18} luminanceSmoothing={0.4} mipmapBlur />
          <DepthOfField focusDistance={0.016} focalLength={0.028} bokehScale={2.8} />
          <Noise opacity={0.05} />
          <Vignette eskil={false} offset={0.18} darkness={0.58} />
        </EffectComposer>
      </Suspense>
    </Canvas>
  )
}
