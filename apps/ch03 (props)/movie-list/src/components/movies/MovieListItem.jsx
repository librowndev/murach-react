import "./MovieListItem.css";

const MovieListItem = ({ movie }) => (
    movie ? (
        <li className="movie-list-item">
            {movie.name} ({movie.year})
        </li>
    ) : (
        <li className="movie-list-empty">
            There are no movies in this list!
        </li>
    )
);

export default MovieListItem;