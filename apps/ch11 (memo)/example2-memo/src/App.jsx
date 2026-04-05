import { useState } from "react";
import { useTheme } from './contexts/ThemeProvider';
import MovieList from './components/MovieList';
import ChangeFavorite from './components/ChangeFavorite';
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

    // set next movie in list as favorite
    const changeFavorite = () => {
        console.warn("Change favorite clicked");
        
        setMovies((prev) => {
            const currentIndex = prev.findIndex((movie) => movie.isFavorite);
            const nextIndex = (currentIndex + 1) % prev.length;
            return prev.map((movie, index) => ({
                ...movie,
                isFavorite: index === nextIndex
            }));
        });
    };

    return (
        <div className={`container ${theme}`}>
            <h1>My Movies</h1>
            <MovieList movies={movies} />
            <ChangeFavorite onChangeFave={changeFavorite} />
            <ToggleTheme />
        </div>
)};

export default App;
