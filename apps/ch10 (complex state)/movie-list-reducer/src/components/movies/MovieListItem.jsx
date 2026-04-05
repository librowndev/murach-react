import IconButton from "../common/IconButton";

import "./MovieListItem.css";

const MovieListItem = ({ movie, onSelect }) => (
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

export default MovieListItem;