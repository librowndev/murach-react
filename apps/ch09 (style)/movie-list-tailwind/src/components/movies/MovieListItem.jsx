import Icon from "../common/Icon";

const MovieListItem = ({ movie, onSelect, onDragStart, onDragOver,
    onDragEnter, onDragEnd }) => (
    movie? (
        <li 
            className="bg-gray-100 border border-gray-400 rounded-lg p-2 m-2 
                       flex items-center justify-between 
                       cursor-move"
            draggable="true"
            onDragStart={onDragStart} onDragOver={onDragOver}
            onDragEnter={onDragEnter} onDragEnd={onDragEnd}
        > 
            {/* Left side - Drag icon */}
            <Icon className="fa fa-grip-vertical mr-4"/>

            {/* Center - Movie info */}
            <span className="text-lg">
                {movie.name} ({movie.year})
            </span>

            {/* Right side - Action icons */}
            <div className="space-x-3">
                <Icon 
                    className="icon fa fa-pencil ml-2" 
                    title="Edit" 
                    onClick={() => onSelect(movie, 'edit')} />
                <Icon 
                    className="icon fa fa-trash ml-2" 
                    title="Delete"
                    onClick={() => onSelect(movie, 'delete')} />
            </div>
        </li>
    ) : (
        <li className="border border-gray-400 rounded-lg p-2 m-2                        
                       bg-gray-100 shadow-sm hover:shadow-md 
                       cursor-default text-center"
        >
            <p>No movies yet. Add your first one!</p>
        </li>
    )
);

export default MovieListItem;