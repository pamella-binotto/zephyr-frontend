export function getBackground(icon) {
    switch (icon) {
        // ☀️ DIA
        case "01d":
            return "from-sky-400 to-blue-600";

        case "02d":
        case "03d":
        case "04d":
            return "from-sky-500 to-slate-500";

        case "09d":
        case "10d":
            return "from-slate-500 to-slate-800";

        case "11d":
            return "from-gray-700 to-gray-950";

        // 🌙 NOITE
        case "01n":
            return "from-slate-900 via-indigo-950 to-slate-950";

        case "02n":
        case "03n":
        case "04n":
            return "from-slate-800 via-slate-900 to-gray-950";

        case "09n":
        case "10n":
            return "from-gray-800 via-slate-900 to-black";

        case "11n":
            return "from-neutral-900 via-gray-950 to-black";

        default:
            return "from-sky-500 to-blue-700";
    }
}