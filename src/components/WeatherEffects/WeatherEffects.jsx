function WeatherEffects({ icon }) {
    const isRaining = ["09d", "09n", "10d", "10n", "11d", "11n"].includes(icon);

    if (!isRaining) return null;

    const drops = Array.from({ length: 35 }, (_, index) => ({
        id: index,
        left: `${(index * 2.9) % 100}%`,              // espalha na largura da tela (0% a 100%)
        animationDuration: `${0.6 + (index % 5) * 0.15}s`, // velocidades diferentes entre 0.6s e 1.2s
        animationDelay: `${(index % 7) * 0.25}s`,          // atrasos diferentes para não caírem juntas
    }));

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
            {drops.map((drop) => (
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