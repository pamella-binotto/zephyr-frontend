import api from "./api";

export async function addFavoriteCity(cityName) {
    const response = await api.post("/city/favorite", {
        cityName,
    });

    return response.data;
}

export async function getFavoriteCities() {
    const response = await api.get("/city/favorite");
    return response.data;
}

export async function removeFavoriteCity(id) {
    await api.delete(`/city/favorite/${id}`);
}

