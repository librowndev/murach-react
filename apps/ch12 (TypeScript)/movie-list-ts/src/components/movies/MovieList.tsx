import { useDragAndDrop } from "../../hooks/useDragAndDrop";
import MovieListItem from "./MovieListItem";  
import "./MovieList.css"; 

import type { Movie, OnMovieSelect } from "../../types/Movie";
import type { OnDrop } from "../../types/DragAndDrop";

interface MovieListProps {
    movies: Movie[];
    onSelect: OnMovieSelect
    onReorder: OnDrop<Movie>;
}

const MovieList = ({ movies, onSelect, onReorder }: MovieListProps) => {
    // pass onReorder to the useDragAndDrop hook and get the object it returns
    const dnd = useDragAndDrop<Movie>(onReorder);
    
    return (
        <ul className="movie-list">
            {movies.length === 0 ? (
                <MovieListItem movie={null} />
            ) : (
                movies.map((movie) => 
                    <MovieListItem 
                        key={movie.id} 
                        movie={movie} 
                        onSelect={onSelect}
                        onDragStart={() => dnd.handleDragStart(movie)}  
                        onDragEnter={() => dnd.handleDragEnter(movie)}
                        onDragOver={dnd.handleDragOver}
                        onDragEnd={dnd.handleDragEnd}
                    />
                )
            )}
        </ul>
    );
};

export default MovieList;