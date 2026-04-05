import "./MovieList.css"; 

const MovieList = ({ movies, onAdd, onDelete }) => {
  return (
    <div className="movie-list">
      <ul>
        {movies.map((movie) => (
          <li key={movie.id}>
            {movie.name} ({movie.year})
            <button onClick={() => onDelete(movie.id)}>Delete</button>
          </li>
        ))}
      </ul>    
      <button onClick={() => onAdd()} >Add Movie</button>
    </ div>
  );
};

export default MovieList;