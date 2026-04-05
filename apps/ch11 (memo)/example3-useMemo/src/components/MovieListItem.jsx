import { memo } from "react";
import "./MovieListItem.css";

const MovieListItem = ({ movie }) => {
    console.log(`MovieListItem rendered: ${movie.title}`);

    return (
        <li className="movie-list-item">
            <span>{movie.title}</span>
            <span>{movie.isFavorite ? "★" : "☆"}</span>
        </li>
    );
};

// wrap with memo to prevent unnecessary re-renders
export default memo(MovieListItem);