import { useContext } from "react";
import { MovieContext } from "../context/MovieContext";
import { useNavigate } from "react-router-dom";

export const Saved = () => {
  const { favorites, watchLater, removeFavorite, removeWatchLater } =
    useContext(MovieContext)!;
  const navigate = useNavigate();

  return (
    <div>
      <h1>Peliculas guardadas</h1>
      <button onClick={() => navigate("/catalogue")}>Volver al catalogo</button>

      <h2>Favoritos</h2>
      {favorites.length === 0 ? (
        <p>No has agregado peliculas aun.</p>
      ) : (
        <div>
          {favorites.map((movie) => (
            <div key={movie.id}>
              <h3>{movie.title}</h3>
              <p>{movie.genre}</p>
              <p>{movie.year}</p>
              <button onClick={() => removeFavorite(movie.id)}>Eliminar</button>
            </div>
          ))}
        </div>
      )}

      <h2>Ver mas tarde</h2>
      {watchLater.length === 0 ? (
        <p>No has agregado peliculas aun.</p>
      ) : (
        <div>
          {watchLater.map((movie) => (
            <div key={movie.id}>
              <h3>{movie.title}</h3>
              <p>{movie.genre}</p>
              <p>{movie.year}</p>
              <button onClick={() => removeWatchLater(movie.id)}>
                Eliminar
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};