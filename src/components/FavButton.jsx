import { itemExist, saveFavMeal, foodDt} from "../loocalStorage/favouritesItems";
import {appContext} from "../App";
import { useContext, useEffect } from "react";
import "./FavButton.css";

const FavButton = ({meal}) => {
  const {favMeals, setFavMeals} = useContext(appContext);

  const addFav = (meal) => {
   
    if(!itemExist(favMeals, meal.idMeal)){
      setFavMeals([...favMeals, meal])
    }
    else{
      const filter = favMeals.filter(item => item.idMeal != meal.idMeal)
      setFavMeals(filter);
      saveFavMeal(filter);
    }
  }



  useEffect(() => {
      saveFavMeal(favMeals);
  }, [favMeals])
  return (
    
    <button className = {`fav-btn`} onClick={() =>  addFav(meal)} > 
      <ion-icon name={ `${itemExist(favMeals, meal.idMeal) ? "heart" : "heart-outline"}`}></ion-icon>
    </button>
  )
}

export default FavButton