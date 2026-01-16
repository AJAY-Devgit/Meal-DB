import { Link } from "react-router-dom";
import FavButton from "./FavButton";
import "./FoodCard.css";
const FoodCard = ({food}) => {
  return (
    <div className="food-card">
      <Link to={`/category/${food.strMeal}/${food.idMeal}`}>
        <div className="img-box">
        <img src={food.strMealThumb} alt={food.strMealThumb} loading="lazy" title={food.strMeal} />
        </div>
        <p className="food-name">{food.strMeal.length > 23 ? food.strMeal.slice(0, 25) + "..." : food.strMeal}</p>
      </Link>
      <FavButton meal = {food} />
    </div>
  )
}

export default FoodCard