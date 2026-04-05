import { useState, useEffect } from 'react'
import { useFetch } from './hooks/useFetch';

import Header from './components/layout/Header';
import Main from './components/layout/Main';
import Sidebar from './components/layout/Sidebar';
import Footer from './components/layout/Footer';

import MovieList from './components/movies/MovieList';
import MovieForm from './components/movies/MovieForm';
import MovieQuotes from './components/movies/MovieQuotes';
import './App.css';

// app name to display in the header and footer
const appName = 'My Movies';

// base URL for movies API
const API_URL = 'http://localhost:2000';

const App = () => {
    const [movies, setMovies] = useState([]); 
    const [selectedMovie, setSelectedMovie] = useState(null);   

    // get fetch functions and loading/error state from custom hook
    const { fetchData, createOptions, loading, error } = useFetch();

    // load movies from API when component mounts 
    useEffect(() => {
        loadMovies();
    }, []);

    const loadMovies = async () => {
        //await new Promise(resolve => setTimeout(resolve, 2000)); // simulate network delay
        const movies = await fetchData(`${API_URL}/movies`);
        if (movies) {
            setMovies(movies);
        }
    };

    /* event handlers for movie operations */
    
    // add a new movie 
    const handleAdd = async (movieToAdd) => {
        /*try {
            // add to API on server
            const options = createOptions('POST', movieToAdd);
            const response = await fetchData(`${API_URL}/movies`, options);

            // add to local state on client 
            setMovies((prev) => [...prev, response.movie]);
        } catch (err) {
            console.error("Error adding movie:", err);
        }*/

        // add to API on server
        const options = createOptions('POST', movieToAdd);
        const response = await fetchData(`${API_URL}/movies`, options);

        // add to local state on client if successful
        if (response) {
            setMovies((prev) => [...prev, response.movie]);
        }
    };

    // delete a movie from the list and API
    const handleDelete = async (id) => {
        // delete from API on server
        const options = createOptions('DELETE');
        const response = await fetchData(`${API_URL}/movies/${id}`, options);

        // delete from local state on client if successful
        if (response) {
            setMovies((prev) => prev.filter((movie) => movie.id !== id));
            setSelectedMovie(null);
        }
    };

    // update a movie after editing in the list and API
    const handleEdit = async (movieToUpdate) => {
        // update in API on server
        const options = createOptions('PUT', movieToUpdate);
        const response = await fetchData(`${API_URL}/movies/${movieToUpdate.id}`, options);

        // update in local state on client if successful
        if (response) {
            setMovies((prev) =>
                prev.map((movie) =>
                    movie.id === movieToUpdate.id ? movieToUpdate : movie
                )
            );            
            setSelectedMovie(null);
        }
    };    

    // select a movie and specify mode: 'edit' or 'delete'
    const handleSelect = (movie, mode) => {
        setSelectedMovie({...movie, mode});
    };

    // cancel edit or delete
    const handleCancel = () => {
        setSelectedMovie(null);
    };

    // reorder movies after drag and drop (doesn't update API)
    const handleReorder = (fromMovie, toMovie) => {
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

    return (
        <div className="container">
            <Header text={appName} />
            <Main>
                {loading && <p>Loading movies...</p>}
                {error && (
                    <div className="error-message">
                        {error} <button onClick={loadMovies}>Reload</button>
                    </div>
                )}
                {!loading && !error && 
                    <MovieList 
                        movies={movies} 
                        onSelect={handleSelect} 
                        onReorder={handleReorder}  
                    />
                }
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
            <Footer text={appName} >
                <MovieQuotes />
            </Footer>
        </div>
    )
}

export default App;