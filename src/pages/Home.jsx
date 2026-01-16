import { useContext, useEffect, useState } from "react";
import { fetchCategories } from "../api/mealdb";
import "./Home.css";
import LoadingSpinner from "../components/LoadingSpinner"
import { Link } from "react-router-dom";
import { appContext } from "../App";
const Home = () => {
  const {loading, setLoading, setSearchInput} = useContext(appContext);
  const [categories, setCategories] = useState([]);
  useEffect(() => {
    setSearchInput("");
    setLoading(true);
    fetchCategories().then((res) => setCategories(res.data.categories)).catch((err) => {
      console.log(err.meaasge);
      setLoading(true);
    }).finally(() => setLoading(false));
  }, [])
  return (
    <section id="home">
      <article className="home-container">
        <h3>Explore Tasty Food Collections</h3>
        <p>Discover tasty recipes crafted from cultures across the globe.</p>

        <div className="all-categories">
          {loading ? <LoadingSpinner /> : categories.map((cat) => <Link key={cat.idCategory} className="card" to={`/category/${cat.strCategory}`} ><img src={cat.strCategoryThumb} />
          <p>{cat.strCategory}</p></Link>)}
        </div>
      </article>
    </section>
  )
}

export default Home