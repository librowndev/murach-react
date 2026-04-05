import { useMemo } from "react";
import MovieListItem from "./MovieListItem";  
import "./MovieList.css"; 

// return cached movie object unless dependency changes
const memoizeMovie = (movie) => {
    return useMemo(
        () => movie,       // fn - function returns the movie object
        [movie.isFavorite] // deps - re-run function if fave changes
    );
};

const MovieList = ({ movies }) => {
    console.log("MovieList rendered");

    return (
        <ul className="movie-list">
            {movies.map((movie) => {
                return (
                    <MovieListItem
                        key={movie.id}
                        movie={memoizeMovie(movie)}  // pass memoized movie object
                    />
                );
            })}
        </ul>
    );
};

export default MovieList;