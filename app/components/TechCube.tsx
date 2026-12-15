import { SiDocker, SiNextdotjs, SiNodedotjs, SiPython, SiReact, SiTypescript } from "react-icons/si";

const faces = [
    { label: "React", Icon: SiReact, transform: (h: number) => `rotateY(0deg) translateZ(${h}px)` },
    { label: "Next.js", Icon: SiNextdotjs, transform: (h: number) => `rotateY(90deg) translateZ(${h}px)` },
    { label: "TypeScript", Icon: SiTypescript, transform: (h: number) => `rotateY(180deg) translateZ(${h}px)` },
    { label: "Node.js", Icon: SiNodedotjs, transform: (h: number) => `rotateY(-90deg) translateZ(${h}px)` },
    { label: "Python", Icon: SiPython, transform: (h: number) => `rotateX(90deg) translateZ(${h}px)` },
    { label: "Docker", Icon: SiDocker, transform: (h: number) => `rotateX(-90deg) translateZ(${h}px)` },
];

/** Cubo 3D en CSS puro que gira mostrando el stack principal. */
const TechCube = ({ size = 180 }: { size?: number }) => {
    const half = size / 2;
    return (
        <div className="cube-scene relative flex items-center justify-center" style={{ width: size * 1.9, height: size * 1.9 }} aria-hidden>
            <div className="orbit orbit-a" style={{ width: size * 1.75, height: size * 1.75 }}>
                <span className="orbit-dot" />
            </div>
            <div className="orbit orbit-b" style={{ width: size * 1.55, height: size * 1.55 }}>
                <span className="orbit-dot" />
            </div>
            <div className="cube" style={{ width: size, height: size }}>
                {faces.map(({ label, Icon, transform }) => (
                    <div key={label} className="cube-face" style={{ transform: transform(half) }}>
                        <Icon className="text-ciberblue drop-shadow-[0_0_8px_#38bdf8]" style={{ width: size * 0.3, height: size * 0.3 }} />
                        <span className="font-[Orbitron] text-white text-xs tracking-widest uppercase">{label}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TechCube;
