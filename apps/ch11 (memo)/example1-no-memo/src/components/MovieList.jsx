import MovieListItem from "./MovieListItem";  
import "./MovieList.css"; 

const MovieList = ({ movies }) => {
    console.log("MovieList rendered");

    return (
        <ul className="movie-list">
            {movies.map((movie) => (
                <MovieListItem
                    key={movie.id}
                    title={movie.title}
                    isFavorite={movie.isFavorite}
                />
            ))}
        </ul>
    );
};

export default MovieList;