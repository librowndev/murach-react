import { memo } from "react";
import "./MovieListItem.css";

const MovieListItem = ({ movie, onChangeFavorite }) => {
    console.log(`MovieListItem rendered: ${movie.title}`);

    return (
        <li className="movie-list-item"
            onClick={() => onChangeFavorite(movie.id)}
        >
            <span>{movie.title}</span>
            <span>{movie.isFavorite ? "★" : "☆"}</span>
        </li>
    );
};

// wrap with memo to prevent unnecessary re-renders
export default memo(MovieListItem);