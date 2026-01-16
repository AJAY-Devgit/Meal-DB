import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom"
import { fetchMealsById } from "../api/mealdb";
import "./FoodDetail.css";
import LoadingSpinner from "../components/LoadingSpinner";
import FavButton from "../components/FavButton";
import { appContext } from "../App";

const FoodDetail = () => {
  const {id} = useParams();
  const [foodDetail, setFoodDetail] = useState([]);
  const {loading, setLoading, setSearchInput} = useContext(appContext)
  

  useEffect(() => {
    setLoading(true);
    setSearchInput("");
    fetchMealsById(id)
    .then((res) => {
      setFoodDetail(res.data.meals[0]);

    })
    .catch((err) => {
      console.log(err.message);
      setLoading(true);
    })
    .finally(() => {
      setLoading(false)
    });
  }, [])

  const ingcredients = [];

  for(let i = 0; i < 20; i++){
    const strIng = foodDetail[`strIngredient${i+1}`];
    const strMeas = foodDetail[`strMeasure${i+1}`];
        if(strIng?.trim()){
          ingcredients.push(`${strMeas} ${strIng}`);
        }
      }
  
  return (
    <div className="food-detail-container">
      {!loading ?<div className="food-detail">
        <h2 className="food-detail-head">{foodDetail.strMeal}</h2>
        <div className="food-des">
          <div className="food-img">
            <img src={foodDetail.strMealThumb} alt={foodDetail.strMealThumb} loading="lazy" />
          </div>
          <div className="detail-box">
            <div className="area">
              <span>{foodDetail.strArea}</span>
              <span>{foodDetail.strCategory}</span>
            </div>
            <div className="ingcred">
              <h4>Ingredients</h4>
              <ul>
                {ingcredients.map((ingcred, index) => <li key={index}>{ingcred}</li>)}
              </ul>
            </div>
            <div className="youtube-link">
              <a href={foodDetail.strYoutube} target="_blank">Watch Video</a>
            </div>
          </div>
          <FavButton meal = {foodDetail} />
        </div>
        <div className="food-instrcution">
          <h4>Instruction :</h4>
          <p>{foodDetail.strInstructions}</p>
        </div>
      </div> : <LoadingSpinner />}
    </div>
  )
}

export default FoodDetail