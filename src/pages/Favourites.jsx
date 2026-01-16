import { useContext, useEffect } from "react";
import {appContext} from "../App";
import FoodCard from "../components/FoodCard";
import "./Favourites.css"
import LoadingSpinner from "../components/LoadingSpinner";

const Favourites = () => {
    const {favMeals, setSearchInput, loading, setLoading} = useContext(appContext);
    useEffect(() => {
      setLoading(true);
      setSearchInput("");
      setTimeout(() => {
        setLoading(false);
      },1000)
         
       
    }, []);
  return (
    <section className="favourites-container">
      {favMeals.length>0 && <h3>Favourites Meals <ion-icon name="heart"></ion-icon></h3>}
      {!favMeals.length && !loading && <p>No favourites meals</p>}
      <div className="favourites">
        {loading ? <LoadingSpinner /> : favMeals.map((meal) => <FoodCard food = {meal} key={meal.idMeal} />)}
      </div>
    </section>
  )
}

export default Favourites