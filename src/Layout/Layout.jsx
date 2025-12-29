import { Outlet } from "react-router"
import { Header } from '../Components/Header/Header'
import { useState, useEffect } from 'react'
import { cardArray } from "../constants";


export const Layout = () => {

  const [searchText, setSearchText] = useState('');
  const [products, setProducts] = useState([]);

  const handleSearch = (event) => {
    setSearchText(event.target.value)
  };

  const handleSearchArray = () => {
    setProducts(cardArray.filter((item) => item.title.includes(searchText) || item.price.includes(searchText)));
  } 

  useEffect(() => {
    setProducts(cardArray)
  }, []);

  return (
    <>
      <Header />
      <main>
        <section className="search">
          <div className="container">
            <div className="search-box">
              <input 
                type="text" 
                value={searchText}
                onChange={handleSearch}
              />
              <button className="btn btn-primary search-btn" onClick={handleSearchArray}>
                <img
                  src="/image/search_icon.svg"
                  alt="search-icon"
                  className="search-btn__icon"
                />
                <span className="search-btn__text">Найти</span>
              </button>
              
            </div>
          </div>
        </section>
        <Outlet context={{products}}/>
        </main>
    
    </>
  )
}