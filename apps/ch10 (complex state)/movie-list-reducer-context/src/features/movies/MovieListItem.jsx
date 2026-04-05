// import the custom hook to access the context
import { useMovies } from './MovieProvider';
import IconButton from "../../components/common/IconButton";
import "./MovieListItem.css";

/* IconButton uses props, not the movie context, because IconButton is  
*  general purpose and shouldn't be aware of the specific context of movies.  
*  This keeps IconButton reusable and decoupled from the movie context. */

const MovieListItem = ({ movie }) => {
    // use the custom hook to access the shared context
    const { onSelect } = useMovies();

    return (
        movie? (
            <li className="movie-list-item">
                {movie.name} ({movie.year})
                <IconButton 
                    label="Edit" 
                    iconClass="fa fa-pencil" 
                    onClick={() => onSelect(movie, 'edit')} 
                />
                <IconButton 
                    label="Delete" 
                    iconClass="fa fa-trash" 
                    onClick={() => onSelect(movie, 'delete')} 
                /> 
            </li>
        ) : (
            <li className="movie-list-empty">
                No movies yet. Add your first one!
            </li>
        )
    );
};

export default MovieListItem;