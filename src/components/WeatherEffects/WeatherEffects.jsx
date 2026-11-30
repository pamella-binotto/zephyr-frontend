function WeatherEffects({ icon }) {
    const isRaining = ["09d", "09n", "10d", "10n", "11d", "11n"].includes(icon);
    const isSunny = icon === "01d";

    if (!isRaining && !isSunny) return null;

    const drops = Array.from({ length: 90 }, (_, index) => ({
        id: index,
        left: `${(index * 13.7) % 100}%`,
        animationDuration: `${0.35 + (index % 5) * 0.08}s`,
        animationDelay: `${(index % 9) * 0.15}s`,
    }));

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
          
            {isSunny && <div className="sun-glow" />}

          
            {isRaining &&
                drops.map((drop) => (
                    <div
                        key={drop.id}
                        className="raindrop"
                        style={{
                            left: drop.left,
                            animationDuration: drop.animationDuration,
                            animationDelay: drop.animationDelay,
                        }}
                    />
                ))}
        </div>
    );
}

export default WeatherEffects;