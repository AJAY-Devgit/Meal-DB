import { useContext, useState } from "react";
import "./Header.css";
import { Link, useNavigate } from "react-router-dom";
import { appContext } from "../App";
const Header = () => {
    const {searchInput, setSearchInput} = useContext(appContext);
    const navigate = useNavigate();
    const handleSearch = () => {
        if(!searchInput.trim()) return;
        navigate(`/search?q=${encodeURIComponent(searchInput)}`)
    }
  return (
    <section className="header">
        <header>
            <nav>
                <Link to='/' className="logo">MealDB</Link>
                <ul>
                    <li><Link to='/'>Categories</Link></li>
                    <li><Link to='favourites'>Favourites</Link></li>
                </ul>
            </nav>
            <div className="search-box">
                <input type="text" name="search_meal" id="search_input" placeholder="Search Food" className="searchFood" onChange={(e) => setSearchInput(e.target.value)} onKeyDown={(e) => {if(e.key == "Enter") handleSearch()}} value={searchInput} />
                <button className="searchBtn" onClick={handleSearch}><ion-icon name ="search"></ion-icon></button>
            </div>
        </header>
    </section>
  )
}

export default Header