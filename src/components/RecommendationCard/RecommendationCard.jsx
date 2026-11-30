function RecommendationCard({ recommendation }) {
    return (
        <div className="max-w-md mx-auto mt-6
        rounded-3xl bg-white/15 backdrop-blur-lg shadow-xl border 
        border-white/20 p-6 text-white">

            <h2 className="text-2xl font-bold mb-4">🍃 Zephyr Recommends</h2>

            <p className="leading-7 text-white/90">{recommendation}</p>

            <p className="text-sm mt-6 text-white/70">✨ Personalized by Zephyr AI</p>

        </div>
    );
}

export default RecommendationCard;