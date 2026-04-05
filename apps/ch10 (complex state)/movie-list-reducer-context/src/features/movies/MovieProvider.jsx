import { createContext, useContext, useReducer } from 'react';

// import the reducer function, initial state, and action constants
import { movieInitialState, movieReducer, ACTIONS as M } from './movieReducer';

// create context with no default 
const MovieContext = createContext();                

// custom hook throws error if not used in provider
const useMovies = () => {
    const context = useContext(MovieContext);
    if (!context) {
        throw new Error('useMovies must be used within a MovieProvider');
    }
    return context;
};    

// provider component
const MovieProvider = ({ children, initialMovies = [] }) => {
    // initializer function for the reducer: inject initial movies 
    const initializer = (state) => ({ ...state, movies: initialMovies });

    // create reducer to work with movies
    const [state, dispatch] = useReducer(
        movieReducer, movieInitialState, initializer);

    // event handlers to work with movies and selected movie
    const addMovie = (newMovie) => 
        dispatch({ type: M.ADD, payload: newMovie });
    
    const selectMovie = (movie, mode) => 
        dispatch({ type: M.SELECT, payload: { movie, mode } });

    const editMovie = (updatedMovie) =>
        dispatch({ type: M.EDIT, payload: updatedMovie });

    const deleteMovie = (id) =>
        dispatch({ type: M.DELETE, payload: id });

    const cancel = () => 
        dispatch({ type: M.CANCEL });

    // object to assign to the value attribute
    const value = {
        movies: state.movies,
        selectedMovie: state.selectedMovie,
        onAdd: addMovie,
        onSelect: selectMovie,
        onEdit: editMovie,
        onDelete: deleteMovie,
        onCancel: cancel,
    };

    // provider component JSX
    return (
        <MovieContext value={value}>
            {children}
        </MovieContext>
    );
}

// export provider and custom hook
export { MovieProvider, useMovies };
