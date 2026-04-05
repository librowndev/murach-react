import { useState } from "react";
import MovieList from "./components/MovieList";
import "./App.css";

// pure function to add a new movie
//const addMovie = (movieList, movie) => [...movieList, movie];

// pure function to delete a movie
/*const deleteMovie = (movieList, id) =>
  movieList.filter((movie) => movie.id !== id);*/

// define an array of initial movies
const initialMovies = [
  { id: 1, name: "Wizard of Oz", year: 1939 },
  { id: 2, name: "The Matrix", year: 1999 },
];

// function to reduce a movie list to the max id value
const getMaxId = (movieList) =>
    movieList.reduce(
        (max, movie) => (movie.id > max ? movie.id : max), // callback function
        0                                                  // initial value of max 
    );

const App = () => {
    const [movies, setMovies] = useState(initialMovies);

    // event handler that uses a pure function to add a movie
    const handleAdd = () => {
        const nextId = getMaxId(movies) + 1;
        setMovies((prev) => [...prev, { id: nextId, name: "Inception", year: 2010 }]);
    };

    // event handler that uses a pure function to delete a movie
    const handleDelete = (id) => {
        setMovies((prev) => prev.filter((movie) => movie.id !== id));
    };
        
    // return JSX for the App component
    return (
        <div className="container">
        <header className="header">
            <h1>My Movies</h1>
        </header>
        <main className="main-content">
            <MovieList 
                movies={movies} 
                onAdd={handleAdd} 
                onDelete={handleDelete} 
            />
        </main>
        <footer className="footer">
            <p>© My Movies. All rights reserved.</p>
        </footer>
        </div>
    );
};

export default App;