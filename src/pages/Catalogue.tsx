import { useContext } from "react";
import { MovieContext } from "../context/MovieContext";
import { useNavigate } from "react-router-dom";

type Movie = {
  id: number;
  title: string;
  genre: string;
  year: number;
};

const movies: Movie[] = [
  { id: 1, title: "Inception", genre: "Sci-Fi", year: 2010 },
  { id: 2, title: "The Dark Knight", genre: "Action", year: 2008 },
  { id: 3, title: "Interstellar", genre: "Sci-Fi", year: 2014 },
  { id: 4, title: "Parasite", genre: "Thriller", year: 2019 },
  { id: 5, title: "The Godfather", genre: "Crime", year: 1972 },
  { id: 6, title: "Pulp Fiction", genre: "Crime", year: 1994 },
];

export const Catalogue = () => {
  const { favorites, watchLater, addFavorite, addWatchLater } =
    useContext(MovieContext)!;
  const navigate = useNavigate();

  return (
    <div>
      <h1>Catalogo de peliculas</h1>
      <button onClick={() => navigate("/saved")}>Ver guardadas</button>
      <div>
        {movies.map((movie) => (
          <div key={movie.id}>
            <h3>{movie.title}</h3>
            <p>{movie.genre}</p>
            <p>{movie.year}</p>
            <button
              onClick={() => addFavorite(movie)}
              disabled={favorites.some((m) => m.id === movie.id)}
            >
              {favorites.some((m) => m.id === movie.id)
                ? "En favoritos"
                : "Agregar a favoritos"}
            </button>
            <button
              onClick={() => addWatchLater(movie)}
              disabled={watchLater.some((m) => m.id === movie.id)}
            >
              {watchLater.some((m) => m.id === movie.id)
                ? "En ver mas tarde"
                : "Ver mas tarde"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};