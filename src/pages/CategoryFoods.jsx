import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom"
import { fetchMealsByCategory } from "../api/mealdb";
import FoodCard from "../components/FoodCard";
import "./CategoryFoods.css";
import LoadingSpinner from "../components/LoadingSpinner";
import { appContext } from "../App";
const FoodCategories = () => {
    const {category} = useParams();
    const {loading, setLoading} = useContext(appContext)
    const [categoryFoods, setCategoryFoods] = useState([]);
  
  
    useEffect(() => {
      setLoading(true);
      fetchMealsByCategory(category)
      .then((res) => setCategoryFoods(res.data.meals))
      .catch((err) => {
        console.log(err);
        setLoading(true);
      })
      .finally(() => setLoading(false));
    }, [])

  return (
    <>
      <section className="categoryFoods-container">
        <h3 className="category-heading">{category}</h3>
        <div className="categoryFoods">
          {loading ? <LoadingSpinner /> : categoryFoods.map((catFood) =>        
            <FoodCard food = {catFood} key={catFood.idMeal}  />
        )}
        </div>
      </section>
    </>
  
  )
}

export default FoodCategories