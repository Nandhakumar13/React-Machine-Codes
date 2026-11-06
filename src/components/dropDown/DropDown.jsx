import { useEffect, useState } from "react";
import { PokeCard } from "./PokeCard";
import PokeCharDetail from "./PokeCharDetail";
import "./dropdown.css";
import pokeapi from "../../assets/pokeapi.png";

const DropDown = () => {
  const [listData, setListData] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const [char, setCharacter] = useState(1);
  const [cardData, setCardData] = useState([]);
  const [loadCard, setCardLoad] = useState(false);
  const [cardErr, setCardErr] = useState(null);

  const url = "https://pokeapi.co/api/v2/pokemon/";

  useEffect(() => {
    const fetchData = async function () {
      setLoading(true);
      try {
        const res = await fetch(url);
        if (!res.ok) {
          throw new Error(`Request failed with status ${res.status}`);
        }
        const data = await res.json();
        setListData((prev) => [...prev, ...data.results]);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    cardDetailHandler();
  }, [char]);

  if (loading) {
    return <h3>Loading users...</h3>;
  }

  if (error) {
    return <p style={{ color: "red" }}>Error: {error.message}</p>;
  }

  const handleChange = (e) => {
    console.log("selected option", e.target.value);
    setCharacter(e.target.value);
  };

  // pokemon character details handler

  const cardDetailHandler = async () => {
    setCardLoad(true);
    try {
      const data = await fetch(`${url}${char}`);
      const res = await data.json();
      if (res) {
        setCardData(res);
      }
    } catch (err) {
      setCardErr(err);
    } finally {
      setCardLoad(false);
    }
  };

  return (
    <>
      {/* top nav bar */}
      <nav className="nav">
        <div className="logo">
          <img src={pokeapi} alt="logoImg" className="logo-img" />
        </div>
      </nav>
      <div className="mainContainer">
        <div className="topPart">
          <div className="main">
            <img src={pokeapi} alt="logoImg" className="main-img" />
          </div>
          <div className="formPart">
            {listData.length === 0 ? (
              <p>No Data found.</p>
            ) : (
              <select
                onChange={handleChange}
                name="listSelection"
                className="selectionBox"
              >
                <option value="">Select an option</option>
                {listData.map((item, index) => (
                  <option key={index} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </select>
            )}
          </div>
          <div className="content">
            <h2>Choose Your Fav Pokemon Character !!!</h2>
            <h4>Select the pokemon to see the more details</h4>
          </div>
        </div>
        <div className="cardPart">
          {loadCard ? (
            <div className="loader">loading......</div>
          ) : (
            <div className="card-container">
              <PokeCharDetail data={cardData} />
            </div>
          )}
        </div>
      </div>

      {/* {
       listData.length === 0 ? (
             <p>No Data found.</p>
        ) : (
            <div className='card-flex-container'>
                {
                     listData.map((elem,index) => (
                        <PokeCard key={index} item={elem}/>
                     ))
                }
            </div>
          
        ) 
    } */}
    </>
  );
};

export default DropDown;
