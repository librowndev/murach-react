import MovieListItem from "./MovieListItem";  
import "./MovieList.css"; 

const MovieList = ({ movies, onChangeFavorite }) => {
    console.log("MovieList rendered");

    return (
        <ul className="movie-list">
            {movies.map((movie) => {
                return (
                    <MovieListItem
                        key={movie.id}
                        movie={movie}
                        onChangeFavorite={onChangeFavorite}
                    />
                );
            })}
        </ul>
    );
};

export default MovieList;