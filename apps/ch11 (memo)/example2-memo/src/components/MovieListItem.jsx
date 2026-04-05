import { memo } from "react";
import "./MovieListItem.css";

const MovieListItem = ({ title, isFavorite }) => {
    console.log(`MovieListItem rendered: ${title}`);

    return (
        <li className="movie-list-item">
            <span>{title}</span>
            <span>{isFavorite ? "★" : "☆"}</span>
        </li>
    );
};

// wrap with memo to prevent unnecessary re-renders
export default memo(MovieListItem);