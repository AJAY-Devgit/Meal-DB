import { fetchMealsById } from "../api/mealdb";

export const STORAGE_KEY = "favourite_meals";

export const loadFavMealsFromLocalStorage = () => {
    const rawData = localStorage.getItem(STORAGE_KEY);
    const getItems = rawData ? JSON.parse(rawData) : [];
    return getItems;
}

export const itemExist = (favItems, id) => {
    const isFav = favItems.find((item) => item.idMeal == id);
    return isFav ? true : false;
}

export const foodDt = async (meal) => {
    const res = await fetchMealsById(meal.idMeal);
    const data = await res.data.meals[0];
    return data;
}

export const saveFavMeal = (meals) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(meals));
}