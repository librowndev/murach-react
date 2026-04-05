// import the theme context hook
import { useTheme } from './contexts/ThemeProvider';

// import the components for the page layout
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';

// import the movie page
import MoviePage from './features/movies/MoviePage';

// import the CSS for the App component
import './App.css';

// app name to display in the header and footer
const appName = 'My Movies';

const App = () => {
    // get the theme flag from the context and use it to set the class
    const { theme } = useTheme();

    return (
        <div className={`container ${theme}`}>
            <Header text={appName} />
            <MoviePage />
            <Footer text={appName} />
        </div>
    )
};

export default App;