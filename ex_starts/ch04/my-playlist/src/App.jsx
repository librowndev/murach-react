// import the useState hook


// import the components for the app
import Header from './components/Header';
import Playlist from './components/Playlist';
import SongForm from './components/SongForm';
import Footer from './components/Footer';

// import the CSS for the App component
import './App.css';

// app name to display in the header and footer
const appName = 'My Playlist';

// array of songs to display in the playlist on load
const songs = [
    { id: 1, title: "Espresso", artist: "Sabrina Carpenter", year: 2024 },
    { id: 2, title: "Electric Feel", artist: "MGMT", year: 2007 },
    { id: 3, title: "Come As You Are", artist: "Nirvana", year: 1991 },
    { id: 4, title: "Dancing Queen", artist: "ABBA", year: 1976, fave: true },
];

const App = () => {
    // state to track the playlist and whether to show the add song form
    

    // event handler to show the add song form
    

    // event handler to hide the add song form
    

    // event handler to add a new song to the playlist
    

    // event handler to delete a song from the playlist
    

    return (
        <div className="container">
            <Header appName={appName}>
                <p>Favorite songs marked with a star</p>
            </Header>
            <main className="main-content">
                <Playlist songs={songs} />
                <button type="button" onClick={null}>Add Song</button>
            </main>   
            <Footer appName={appName} />
        </div>
    );
};

export default App;