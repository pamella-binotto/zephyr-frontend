import { Link } from "react-router-dom";

function Header() {
    return (
        <header className="max-w-6xl mx-auto px-4 pt-4">
            <Link to="/" className="text-white/80 hover:text-white font-semibold tracking-wide">
                🌤️ Zephyr
            </Link>
        </header>
    );
}

export default Header;