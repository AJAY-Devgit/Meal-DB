import "./App.css";
import Header from './components/Header'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import CategoryFoods from './pages/CategoryFoods'
import FoodDetail from "./pages/FoodDetail";
import { createContext, useState, useEffect} from "react";
import Favourites from "./pages/Favourites";
import { loadFavMealsFromLocalStorage } from "./loocalStorage/favouritesItems";
import SearchItems from "./pages/SearchItems";

export const appContext = createContext();

const App = () => {
  const [searchInput, setSearchInput] = useState("");
  const [favMeals, setFavMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {   
    setFavMeals(loadFavMealsFromLocalStorage());
  }, [])
  
  return (
    <appContext.Provider value={{favMeals, setFavMeals, searchInput, setSearchInput, loading, setLoading}}>
      <BrowserRouter>
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/category/:category' element={<CategoryFoods />} />
        <Route path='/search' element={<SearchItems />} />
        <Route path='/category/:name/:id' element={<FoodDetail />} />
        <Route path='/favourites' element={<Favourites />} />
        <Route path='*' element={<h1 className="page-not-found">Page Not Found</h1>} />
      </Routes>
    </BrowserRouter>
    </appContext.Provider>
  )
}

export default App