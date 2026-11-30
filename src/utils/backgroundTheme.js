export function getBackground(icon) {
    switch (icon) {
        case "01d":
            return "from-sky-400 to-blue-600";

        case "01n":
            return "from-slate-900 to-indigo-950";

        case "02d":
        case "03d":
        case "04d":
        case "02n":
        case "03n":
        case "04n":
            return "from-sky-500 to-slate-500";

        case "09d":
        case "10d":
        case "09n":
        case "10n":
            return "from-slate-500 to-slate-800";

        case "11d":
        case "11n":
            return "from-gray-700 to-gray-950";

        default:
            return "from-sky-500 to-blue-700";
    }
}