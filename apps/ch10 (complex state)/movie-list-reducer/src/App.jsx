// import from React and movieReducer.js
import { useReducer } from 'react'
import { movieReducer, movieInitialState, ACTIONS as M } 
    from './reducers/movieReducer';

// import the components for the page layout
import Header from './components/layout/Header';
import Main from './components/layout/Main';
import Sidebar from './components/layout/Sidebar';
import Footer from './components/layout/Footer';

// import the components for displaying the movie list and form
import MovieList from './components/movies/MovieList';
import MovieForm from './components/movies/MovieForm';

// import the CSS for the App component
import './App.css';

// app name to display in the header and footer
const appName = 'My Movies';

// initializer function: override the movies property of the state object 
const initializer = (state) => {
    return { ...state, movies: [
        { id: 1, name: "Wicked", year: 2024 },
        { id: 2, name: "The Matrix", year: 1999 },
    ]};
};

const App = () => {
    // pass reducer function, initial state, and initializer to useReducer():
    // `state` holds the current state of  the movie list
    // `dispatch` sends actions to the movieReducer function.
    const [state, dispatch] = useReducer(
        movieReducer, movieInitialState, initializer);

    // add a new movie
    const handleAdd = (newMovie) =>
        dispatch({ type: M.ADD, payload: newMovie });

    // select a movie 
    const handleSelect = (movie, mode) => 
        dispatch({ type: M.SELECT, payload: { movie, mode } });

    // edit a movie
    const handleEdit = (updatedMovie) =>
        dispatch({ type: M.EDIT, payload: updatedMovie });

    // delete a movie
    const handleDelete = (id) =>
        dispatch({ type: M.DELETE, payload: id });

    // Cancel edit or delete
    const handleCancel = () => 
        dispatch({ type: M.CANCEL });

    return (
        <div className="container">
            <Header text={appName} />
            <Main>
                <MovieList 
                    movies={state.movies} 
                    onSelect={handleSelect}
                />
            </Main>
            <Sidebar>
                <MovieForm 
                    selectedMovie={state.selectedMovie} 
                    onAdd={handleAdd}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    onCancel={handleCancel}
                />
            </Sidebar>
            <Footer text={appName} />
        </div>
    )
}

export default App;