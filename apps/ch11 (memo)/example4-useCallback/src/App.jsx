import { useState, useCallback } from "react";
import { useTheme } from './contexts/ThemeProvider';
import MovieList from './components/MovieList';
import ToggleTheme from './components/ToggleTheme';
import './App.css'

const App = () => {
    console.log("App rendered");

    const { theme } = useTheme();

    const [movies, setMovies] = useState([
        { id: 1, title: "Wicked", isFavorite: true },
        { id: 2, title: "The Matrix", isFavorite: false },
        { id: 3, title: "Casablanca", isFavorite: false },
        { id: 4, title: "Inception", isFavorite: false },
    ]);

    // switch favorite status of selected movie - plain
    /*const changeFavorite = (id) => {
        console.warn("Change favorite clicked");
        
        setMovies((prev) =>
            prev.map((movie) =>
                movie.id === id
                    ? { ...movie, isFavorite: !movie.isFavorite }
                    : movie
            )
        );
    };*/ 
    // switch favorite status of selected movie - memoized
    const changeFavorite = useCallback((id) => {
        console.warn("Change favorite clicked");

        setMovies((prev) =>
            prev.map((movie) =>
                movie.id === id
                    ? { ...movie, isFavorite: !movie.isFavorite }
                    : movie
            )
        );
    }, []); 

    return (
        <div className={`container ${theme}`}>
            <h1>My Movies</h1>
            <MovieList movies={movies} onChangeFavorite={changeFavorite} />
            <ToggleTheme />
        </div>
)};

export default App;
