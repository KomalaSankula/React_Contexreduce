import React, { useContext } from "react";
import { FavoritesContext } from "./FavoritesContext";
import "./assets/Style.css";

const items = [
  { id: 1, name: "Video 1" },
  { id: 2, name: "Video 2" },
  { id: 3, name: "Video 3" },
];

const FavoriteUI = () => {
  const context = useContext(FavoritesContext);
  if (!context) return null;

  const { state, dispatch } = context;

  const isLiked = (id: number) => state.favorites.includes(id);

  return (
    <div className="container">
      <h1>Favorites</h1>

      <h3>Total Likes: {state.favorites.length}</h3>

      <ul className="list">
        {items.map((item) => (
          <li key={item.id} className="list-item">
            {item.name}

            <button
              className={isLiked(item.id) ? "liked" : ""}
              onClick={() =>
                dispatch({
                  type: isLiked(item.id) ? "UNLIKE" : "LIKE",
                  payload: item.id,
                })
              }
            >
              {isLiked(item.id) ? "❤️ Liked" : "🤍 Like"}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FavoriteUI;