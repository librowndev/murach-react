// import the movie provider
import { MovieProvider } from "./MovieProvider";

// import the subcomponents
import MovieList from "./MovieList";
import MovieForm from "./MovieForm";

// import the layout components
import Main from "../../components/layout/Main";
import Sidebar from "../../components/layout/Sidebar";

// import the theme toggle component
import ToggleTheme from "../../components/common/ToggleTheme";

// create some initial movies to pass to the provider 
const initialMovies = [
    { id: 1, name: "Wicked", year: 2024 },
    { id: 2, name: "The Matrix", year: 1999 },
];

// MovieProvider wraps components so they can access the 
// movie context via the useMovies custom hook
const MoviePage = () => (
    <MovieProvider initialMovies={initialMovies}>
        <Main>
            <MovieList />
            <ToggleTheme />
        </Main>
        <Sidebar>
            <MovieForm />
        </Sidebar>
    </MovieProvider>
);

export default MoviePage;