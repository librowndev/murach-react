// import the components for the page layout
import Header from './components/layout/Header';
import Main from './components/layout/Main';
import Footer from './components/layout/Footer';

// import the component for the movie list
import MovieList from './components/movies/MovieList';

// import the CSS for the App component
import './App.css';

// app name to display in the header and footer
const appName = 'My Movies';

// array of movies to display in the movie list
const movies = [
    { id: 1, name: "Wizard of Oz", year: 1939 },
    { id: 2, name: "The Matrix", year: 1999 },
    { id: 3, name: "Wicked", year: 2024 },
    { id: 4, name: "The Godfather", year: 1972 }
];

const App = () => {
    // JSX for the App component
    return (
        <div className="container">
            <Header text={appName} />
            <Main>
                <MovieList movies={movies} /> 
            </Main>    
            <Footer text={appName} />
        </div>
    );
};

export default App;