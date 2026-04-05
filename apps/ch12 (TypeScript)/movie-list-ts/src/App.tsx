import { useState } from 'react'

import Header from './components/layout/Header';
import Main from './components/layout/Main';
import Sidebar from './components/layout/Sidebar';
import Footer from './components/layout/Footer';

import MovieList from './components/movies/MovieList';
import MovieForm from './components/movies/MovieForm';
import MovieQuotes from './components/movies/MovieQuotes';
import './App.css';

import moviesData from './data/movies.json';
import quotesData from './data/movie_quotes.json';

import type { Movie, SelectedMovie } from './types/Movie';

// app name to display in the header and footer
const appName = 'My Movies';

const App = () => {
    // use custom hook to manage local storage for movies
    const [movies, setMovies] = 
        useState<Movie[]>(moviesData);

    // state variable for selected movie (null if no selection))
    const [selectedMovie, setSelectedMovie] = 
        useState<SelectedMovie | null>(null);

    /* event handlers for movie operations */

    // reorder movies after drag and drop
    const handleReorder = (fromMovie: Movie, toMovie: Movie) => {
        // don't do anything if no movies or same movie
        if (!fromMovie || !toMovie || fromMovie.id === toMovie.id) return;
        
        // update the movies state
        setMovies(prev => {
            // get the indexes of the movies
            const fromIndex = prev.findIndex(m => m.id === fromMovie.id);
            const toIndex = prev.findIndex(m => m.id === toMovie.id);

            // if neither index is found, return previous state
            if (fromIndex === -1 || toIndex === -1) return prev;

            // copy previous state 
            const updated = [...prev];  

            // reorder by removing the from movie
            // and inserting it at the to index
            const [moved] = updated.splice(fromIndex, 1);
            updated.splice(toIndex, 0, moved);
            return updated;
        });
    };

    // add a new movie
    const handleAdd = (newMovie: Movie) => {
        setMovies(prev => [...prev, newMovie]);
    };

    // select a movie
    const handleSelect = (movie: Movie, mode: 'edit' | 'delete') => {
        setSelectedMovie({...movie, mode});
    };

    // delete a movie
    const handleDelete = (id: number) => {
        setMovies((prev) => 
            prev.filter((movie) => 
                movie.id !== id
            )
        );
        // clear selected movie
        setSelectedMovie(null);
    };

    // edit a movie
    const handleEdit = (updatedMovie: Movie) => {
        setMovies((prev) =>
            prev.map((movie) =>
                movie.id === updatedMovie.id ? updatedMovie : movie
            )
        );
        // clear selected movie
        setSelectedMovie(null);
    };

    // Cancel edit or delete
    const handleCancel = () => {
        setSelectedMovie(null);
    };

    return (
        <div className="container">
            <Header text={appName} />
            <Main>
                <MovieList 
                    movies={movies} 
                    onSelect={handleSelect}
                    onReorder={handleReorder}  
                />
            </Main>
            <Sidebar>
                <MovieForm 
                    selectedMovie={selectedMovie}
                    onAdd={handleAdd} 
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    onCancel={handleCancel}
                />
            </Sidebar>
            <Footer text={appName}>
                <MovieQuotes quotes={quotesData} />
            </Footer>
        </div>
    )
}

export default App;