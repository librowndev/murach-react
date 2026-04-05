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

export default MovieListItem;