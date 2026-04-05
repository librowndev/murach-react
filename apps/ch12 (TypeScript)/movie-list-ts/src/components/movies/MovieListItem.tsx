import Icon from "../common/Icon";
import "./MovieListItem.css";

import type { DragEventHandler } from 'react';
import type { Movie, OnMovieSelect } from "../../types/Movie";

interface MovieListItemProps {
    movie: Movie | null;
    onSelect?: OnMovieSelect;
    onDragStart?: DragEventHandler<HTMLLIElement>;
    onDragEnter?: DragEventHandler<HTMLLIElement>;
    onDragOver?: DragEventHandler<HTMLLIElement>;
    onDragEnd?: DragEventHandler<HTMLLIElement>;
}

const MovieListItem = ({ movie, onSelect, onDragStart, onDragEnter,
    onDragOver, onDragEnd }: MovieListItemProps) => {
    return !movie ? (
        <li className="movie-list-empty">
            <p>No movies yet. Add your first one!</p>
        </li>
    ) : (
        <li 
            className="movie-list-item"
            draggable="true"
            onDragStart={onDragStart}
            onDragOver={onDragOver}
            onDragEnter={onDragEnter}
            onDragEnd={onDragEnd}
        > 
            <Icon className="fa fa-grip-vertical" title="Reorder" />
            {movie.name} ({movie.year})
            <Icon 
                className="icon fa fa-pencil" 
                title="Edit" 
                onClick={() => onSelect?.(movie, 'edit')} />
            <Icon 
                className="icon fa fa-trash" 
                title="Delete"
                onClick={() => onSelect?.(movie, 'delete')} />
        </li>
    );
};

export default MovieListItem;