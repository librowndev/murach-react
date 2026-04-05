// import the custom hook to access the context
import { useMovies } from './MovieProvider';
import MovieListItem from "./MovieListItem";  
import "./MovieList.css"; 

const MovieList = () => {
    // use the custom hook to access the shared context
    const { movies } = useMovies(); 

    return (
        <ul className="movie-list">
            {movies.length === 0 ? (
                <MovieListItem movie={null} />
            ) : (
                movies.map((movie) => 
                    <MovieListItem 
						key={movie.id} 
						movie={movie} 
					/>
				)
            )}
        </ul>
    );
};

export default MovieList;