import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { ContactShadows, Environment, Float } from '@react-three/drei'
import * as THREE from 'three'

/**
 * Ultra-Premium Procedural 3D Avatar (v3.8)
 * Dynamic Layering & Multi-Engine Trait Sync.
 */
export function Character({ traits }) {
    const ref = useRef()
    const {
        skinColor,
        hairColor,
        topColor,
        bottomColor,
        shoeColor,
        hairStyle,
        topType,
        bottomType,
        bodySize,
        eyeColor,
        eyeStyle,
        mood,
        gender
    } = traits

    useFrame((state) => {
        const t = state.clock.getElapsedTime()
        if (ref.current) {
            ref.current.rotation.y = Math.sin(t * 0.2) * 0.05
        }
    })

    const scale = useMemo(() => 1 + (bodySize - 50) * 0.006, [bodySize])

    return (
        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.2}>
            <group ref={ref} scale={scale} position={[0, -0.9, 0]}>
                <Head skin={skinColor} hair={hairColor} style={hairStyle} eye={eyeColor} eyeStyle={eyeStyle} mood={mood} />
                <Torso color={topColor} type={topType} skin={skinColor} gender={gender} />
                <Arms skin={skinColor} color={topColor} type={topType} gender={gender} />
                <Legs color={bottomColor} type={bottomType} />
                <Shoes color={shoeColor} />
                <ContactShadows resolution={1024} scale={10} blur={2.5} opacity={0.4} far={10} color="#000000" />
            </group>
        </Float>
    )
}

function Head({ skin, hair, style, eye, eyeStyle, mood = 'neutral' }) {
    // Advanced Eye Scaling
    const eyeScale = useMemo(() => {
        if (eyeStyle === 1) return [1.1, 0.4, 1] // Focused
        if (eyeStyle === 3) return [2.5, 0.3, 1] // Robotic/Visor
        if (eyeStyle === 4) return [1, 0.6, 1] // Tired
        return [1, 1, 1]
    }, [eyeStyle])

    return (
        <group position={[0, 1.5, 0]}>
            <mesh castShadow>
                <sphereGeometry args={[0.28, 64, 64]} />
                <meshStandardMaterial color={skin} roughness={0.3} envMapIntensity={0.8} />
            </mesh>

            {/* FACE RIG */}
            <group position={[0, 0, 0.24]}>
                {eyeStyle === 3 ? (
                    // ROBOTIC VISOR
                    <mesh position={[0, 0.05, 0.02]}>
                        <boxGeometry args={[0.4, 0.08, 0.05]} />
                        <meshStandardMaterial color="#111" emissive={eye} emissiveIntensity={2} />
                    </mesh>
                ) : (
                    <group>
                        {/* Eyes */}
                        <Eye side={-1} color={eye} scale={eyeScale} mood={mood} style={eyeStyle} />
                        <Eye side={1} color={eye} scale={eyeScale} mood={mood} style={eyeStyle} />
                    </group>
                )}

                {/* Mouth */}
                <Mouth mood={mood} />
            </group>

            {/* HAIR REBORN */}
            <group>
                {style === 0 && <mesh rotation={[-0.2, 0, 0]}><sphereGeometry args={[0.29, 32, 32]} /><meshStandardMaterial color={hair} roughness={1} /></mesh>}
                {style === 1 && <mesh position={[0, 0.28, 0.05]} rotation={[-0.3, 0, 0]}><boxGeometry args={[0.08, 0.35, 0.4]} /><meshStandardMaterial color={hair} /></mesh>}
                {style === 2 && (
                    <group>
                        <mesh position={[0, 0.1, -0.1]}><sphereGeometry args={[0.3, 32, 32]} /><meshStandardMaterial color={hair} /></mesh>
                        <mesh position={[0.28, -0.2, -0.1]} rotation={[0, 0, -0.3]}><capsuleGeometry args={[0.08, 0.5, 4, 16]} /><meshStandardMaterial color={hair} /></mesh>
                    </group>
                )}
                {style === 3 && (
                    <group position={[0, 0.28, 0]}>
                        {[...Array(5)].map((_, i) => (
                            <mesh key={i} position={[0, 0.1 * i, 0.05 * i]} rotation={[-0.5 * i, 0, 0]}>
                                <coneGeometry args={[0.08, 0.2, 8]} />
                                <meshStandardMaterial color={hair} />
                            </mesh>
                        ))}
                    </group>
                )}
                {style === 4 && <mesh position={[0, 0.1, 0]}><sphereGeometry args={[0.38, 32, 32]} /><meshStandardMaterial color={hair} roughness={1} /></mesh>}
                {style === 6 && <mesh position={[0, 0.35, -0.1]}><sphereGeometry args={[0.12, 16, 16]} /><meshStandardMaterial color={hair} /></mesh>}
                {style >= 7 && (
                    <group>
                        <mesh position={[0.15, 0.35, -0.1]}><sphereGeometry args={[0.1, 16, 16]} /><meshStandardMaterial color={hair} /></mesh>
                        <mesh position={[-0.15, 0.35, -0.1]}><sphereGeometry args={[0.1, 16, 16]} /><meshStandardMaterial color={hair} /></mesh>
                    </group>
                )}
            </group>
        </group>
    )
}

function Eye({ side, color, scale, mood, style }) {
    if (style === 2) { // Closed
        return <mesh position={[side * 0.1, 0.05, 0.04]} rotation={[0, 0, 0]}><torusGeometry args={[0.04, 0.005, 8, 16, Math.PI]} /><meshStandardMaterial color="#000" opacity={0.5} transparent /></mesh>
    }
    return (
        <group position={[side * 0.1, 0.05, 0.04]} scale={scale}>
            <mesh><sphereGeometry args={[0.045, 16, 16]} /><meshStandardMaterial color="white" /></mesh>
            <mesh position={[0, 0, 0.02]}><sphereGeometry args={[0.025, 8, 8]} /><meshStandardMaterial color={color} /></mesh>
            <mesh position={[0, 0.07, 0]} rotation={[0, 0, mood === 'angry' ? side * 0.4 : (mood === 'sad' ? side * -0.3 : 0)]}>
                <boxGeometry args={[0.12, 0.015, 0.02]} /><meshStandardMaterial color="#333" />
            </mesh>
        </group>
    )
}

function Mouth({ mood }) {
    return (
        <group position={[0, -0.1, 0.04]}>
            {mood === 'happy' && <mesh><torusGeometry args={[0.045, 0.008, 16, 32, Math.PI]} /><meshStandardMaterial color="#451a03" /></mesh>}
            {mood === 'sad' && <mesh rotation={[0, 0, Math.PI]}><torusGeometry args={[0.045, 0.008, 16, 32, Math.PI]} /><meshStandardMaterial color="#451a03" /></mesh>}
            {mood === 'angry' && <mesh><boxGeometry args={[0.08, 0.012, 0.01]} /><meshStandardMaterial color="#451a03" /></mesh>}
            {mood === 'surprised' && <mesh><torusGeometry args={[0.03, 0.008, 16, 32, Math.PI * 2]} /><meshStandardMaterial color="#451a03" /></mesh>}
            {mood === 'neutral' && <mesh><boxGeometry args={[0.07, 0.008, 0.01]} /><meshStandardMaterial color="#451a03" /></mesh>}
        </group>
    )
}

function Torso({ color, type, skin, gender }) {
    const broad = gender === 'masculine' ? 1.25 : 1.0
    return (
        <group position={[0, 0.85, 0]}>
            <mesh castShadow scale={[broad, 1, 1]}>
                {type === 3 ? <boxGeometry args={[0.5, 0.75, 0.45]} /> : <cylinderGeometry args={[0.26, 0.22, 0.75, 64]} />}
                <meshStandardMaterial color={color} metalness={type === 3 ? 0.6 : 0.1} roughness={0.4} />
            </mesh>
            {/* Trench Coat Extension */}
            {type === 4 && <mesh position={[0, -0.4, 0]} scale={[broad, 1, 1]}><cylinderGeometry args={[0.26, 0.45, 0.6, 32]} /><meshStandardMaterial color={color} /></mesh>}
            <mesh position={[0, 0.42, 0]}><cylinderGeometry args={[0.1, 0.1, 0.15]} /><meshStandardMaterial color={skin} /></mesh>
        </group>
    )
}

function Arms({ skin, color, type, gender }) {
    const broad = gender === 'masculine' ? 1.25 : 1.0
    return (
        <group position={[0, 1.05, 0]}>
            <Arm side={-1} skin={skin} color={color} type={type} broad={broad} />
            <Arm side={1} skin={skin} color={color} type={type} broad={broad} />
        </group>
    )
}

function Arm({ side, skin, color, type, broad }) {
    return (
        <group position={[side * (0.32 * broad), 0, 0]} rotation={[0, 0, side * -0.15]}>
            <mesh position={[0, 0, 0]}><capsuleGeometry args={[0.1, 0.35, 4, 16]} /><meshStandardMaterial color={color} /></mesh>
            <mesh position={[0, -0.28, 0]}><capsuleGeometry args={[0.08, 0.35, 4, 16]} /><meshStandardMaterial color={skin} /></mesh>
            <mesh position={[0, -0.52, 0]}><sphereGeometry args={[0.09, 16, 16]} /><meshStandardMaterial color={skin} /></mesh>
        </group>
    )
}

function Legs({ color, type }) {
    return (
        <group position={[0, 0.3, 0]}>
            <mesh position={[-0.14, 0, 0]} castShadow><capsuleGeometry args={[0.12, 0.75, 8, 16]} /><meshStandardMaterial color={color} /></mesh>
            <mesh position={[0.14, 0, 0]} castShadow><capsuleGeometry args={[0.12, 0.75, 8, 16]} /><meshStandardMaterial color={color} /></mesh>
        </group>
    )
}

function Shoes({ color }) {
    return (
        <group position={[0, -0.05, 0.05]}>
            <mesh position={[-0.14, 0, 0]} castShadow><boxGeometry args={[0.18, 0.15, 0.4]} /><meshStandardMaterial color={color} /></mesh>
            <mesh position={[0.14, 0, 0]} castShadow><boxGeometry args={[0.18, 0.15, 0.4]} /><meshStandardMaterial color={color} /></mesh>
        </group>
    )
}
