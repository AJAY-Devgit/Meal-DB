import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom';
import "./SearchItems.css";
import { fetchSearchMeals } from '../api/mealdb';
import LoadingSpinner from '../components/LoadingSpinner';
import FoodCard from '../components/FoodCard';

const SearchItems = () => {
    const [loading, setLoading] = useState(true);
    const [searchParams] = useSearchParams();
    const query = searchParams.get("q") || "";
    const [searchMeals, setSearchMeals] = useState([]);

    useEffect(() => {
        if(!query){
            searchMeals([]);
            setLoading(false);
            return;
        }
        setLoading(true);
        fetchSearchMeals(query).then((res) => setSearchMeals(res.data.meals)).catch((err) => {
            console.log(err.message);
            setLoading(true);
        }).finally(() => setLoading(false))
    }, [query]);

  return (
    <div className="SearchItems-container">
        <h3>{!loading && searchMeals && `Search "${query}"`}</h3>
        {!searchMeals && !loading && (<p>Search "{query}" meal not found</p>)}
        <div className="SearchItems">
            {loading ? <LoadingSpinner /> : searchMeals && searchMeals.map((meal) => <FoodCard key={meal.idMeal} food={meal} />)}
        </div>
    </div>
  )
}

export default SearchItems