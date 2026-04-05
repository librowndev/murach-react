// import the useState hook
import { useState } from 'react';

// import { useReducer } from 'react';
import { PlaylistProvider } from './contexts/PlaylistProvider';

// import the components for the app
import Header from './components/Header';
import Playlist from './components/Playlist';
import SongForm from './components/SongForm';
import Footer from './components/Footer';

// import the CSS for the App component
import './App.css';

// app name to display in the header and footer
const appName = 'My Playlist';

// array of songs to display in the playlist
const initialSongs = [
    { id: 1, title: "Espresso", artist: "Sabrina Carpenter", year: 2024 },
    { id: 2, title: "Electric Feel", artist: "MGMT", year: 2007 },
    { id: 3, title: "Come As You Are", artist: "Nirvana", year: 1991 },
    { id: 4, title: "Dancing Queen", artist: "ABBA", year: 1976, fave: true },
];

const App = () => {
    // state to track whether to show the add song form
    const [showForm, setShowForm] = useState(false);

    // event handler to show the add song form
    const handleShowForm = () => setShowForm(true);

    // event handler to hide the add song form
    const handleHideForm = () => setShowForm(false);

    // JSX for the App component
    return (
        <div className="container">
            <Header appName={appName}>
                <p>Favorite songs marked with a star</p>
            </Header>
            <PlaylistProvider initialSongs={initialSongs}>
                <main className="main-content">
                    <Playlist />
                    {showForm ? (
                        <SongForm onCancel={handleHideForm} />
                    ) : (
                        <button type="button" onClick={handleShowForm}>Add Song</button>
                    )}
                </main>   
            </PlaylistProvider>
            <Footer appName={appName} />
        </div>
    );
};

export default App;