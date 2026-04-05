import "./MovieList.css"; 

const MovieList = (props) => {
  return (
    <div className="movie-list">
      <ul>
        {props.movies.map((movie) => (
          <li key={movie.id}>
            {movie.name} ({movie.year})
            <button onClick={() => props.onDelete(movie.id)}>Delete</button>
          </li>
        ))}
      </ul>    
      <button onClick={() => props.onAdd()} >Add Movie</button>
    </ div>
  );
};

export default MovieList;