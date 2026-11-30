import { useMemo } from "react";

const RAIN_LEVELS = {
    light: {
        count: 35,
        duration: [1.1, 1.8],  
        wind: 10,              
        height: [8, 14],       
        opacity: [0.2, 0.45],
        width: 1,
        lightning: false,
    },
    moderate: {
        count: 90,
        duration: [0.7, 1.2],
        wind: 40,
        height: [12, 22],
        opacity: [0.25, 0.6],
        width: 1.5,
        lightning: false,
    },
    heavy: {
        count: 180,
        duration: [0.4, 0.8], 
        wind: 120,            
        height: [18, 34],
        opacity: [0.3, 0.75],
        width: 2,
        lightning: true,
    },
};

function getRainLevel(icon) {
    if (icon?.startsWith("09")) return "light";
    if (icon?.startsWith("10")) return "moderate";
    if (icon?.startsWith("11")) return "heavy";
    return null;
}

const rand = (min, max) => min + Math.random() * (max - min);

function WeatherEffects({ icon }) {
    const isSunny = icon === "01d";
    const level = getRainLevel(icon);

    const drops = useMemo(() => {
        if (!level) return [];
        const cfg = RAIN_LEVELS[level];
        const angle = (Math.atan(cfg.wind / 800) * 180) / Math.PI;

        return Array.from({ length: cfg.count }, (_, id) => {
            const depth = Math.random(); 
            return {
                id,
                left: `${rand(-10, 110)}%`, 
                duration: `${cfg.duration[1] - depth * (cfg.duration[1] - cfg.duration[0])}s`,
                delay: `-${rand(0, 2)}s`,
                opacity: cfg.opacity[0] + depth * (cfg.opacity[1] - cfg.opacity[0]),
                height: `${cfg.height[0] + depth * (cfg.height[1] - cfg.height[0])}px`,
                width: `${cfg.width * (0.6 + depth * 0.6)}px`,
                wind: `-${cfg.wind}px`,
                angle: `${angle}deg`,
            };
        });
    }, [level]);

    if (!level && !isSunny) return null;

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
            {isSunny && <div className="sun-glow" />}

            {level === "heavy" && <div className="lightning" />}

            {drops.map((d) => (
                <div
                    key={d.id}
                    className="raindrop"
                    style={{
                        left: d.left,
                        height: d.height,
                        width: d.width,
                        opacity: d.opacity,
                        animationDuration: d.duration,
                        animationDelay: d.delay,
                        "--wind": d.wind,
                        rotate: d.angle,
                    }}
                />
            ))}
        </div>
    );
}

export default WeatherEffects;