import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getCityByCoordinates } from "../../services/weatherService";

function SearchBar({ city, setCity }) {
    const [search, setSearch] = useState(city);
    const [isLoggedIn, setLoggedIn] = useState(Boolean(localStorage.getItem("token")));
    const navigate = useNavigate

    function handleSearch() {
        setCity(search);
    }

    useEffect(() => {
        setSearch(city);
    }, [city]);

    function handleKeyDown(e) {
        if (e.key === "Enter") {
            handleSearch();
        }
    }

    function handleLogout() {
        localStorage.removeItem("token");
        setLoggedIn(false);
        navigate("/login");
    }

    async function loadCurrentLocation() {
        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const lat = position.coords.latitude;
                const lon = position.coords.longitude;

                const city = await getCityByCoordinates(lat, lon);

                setSearch(city);
                setCity(city);
            },
            () => {
                console.log("Using default city.");
            }
        );
    }

    useEffect(() => {
        loadCurrentLocation();
    }, []);

    return (
        <div className="max-w-5xl mx-auto mt-6 px-4">
            <div className="flex items-center bg-white rounded-full shadow-lg px-3 py-2">
                <div className="flex-1">
                    <button onClick={handleSearch} className="text-xl px-2">🔍</button>
                    <input
                        className="flex-1 outline-none px-2 text-gray-700"
                        type="text"
                        placeholder=" Search city ..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        onKeyDown={handleKeyDown}
                    />
                </div>

                <button className="text-xl px-2 cursor-pointer" onClick={loadCurrentLocation} title="Minha localização">
                    📍
                </button>

                {isLoggedIn ? (
                    <>
                        <Link to="/favorites" className="text-xl px-2 cursor-pointer" title="Minhas cidades favoritas">
                            ⭐
                        </Link>
                        <button onClick={handleLogout} className="text-xl px-2 cursor-pointer" title="Sair">
                            🚪
                        </button>
                    </>
                ) : (
                    <Link to="/login" className="text-xl px-2 cursor-pointer" title="Entrar">
                        👤
                    </Link>
                )}
            </div>
        </div>
    );
}

export default SearchBar;