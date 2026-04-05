// import the useState hook
import { useState } from 'react';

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
    // state to track the playlist and whether to show the add song form
    const [playlist, setPlaylist] = useState(initialSongs);
    const [showForm, setShowForm] = useState(false);

    // event handler to show the add song form
    const handleShowForm = () => setShowForm(true);

    // event handler to hide the add song form
    const handleHideForm = () => setShowForm(false);

    // event handler to add a new song to the playlist
    const handleAddSong = (newSong) => {
        setPlaylist((prev) => {
            const maxId = prev.reduce((max, song) => (song.id > max ? song.id : max), 0);
            return [...prev, { ...newSong, id: maxId + 1 }];
        });
        setShowForm(false);  // close the form after adding
    };

    // event handler to delete a song from the playlist
    /*const handleDeleteSong = (id) => {
        setPlaylist((prev) => prev.filter((song) => song.id !== id));
    };*/
    const handleDeleteSong = (id) => {
        const index = playlist.findIndex((song) => song.id === id);
        if (index !== -1) {
            playlist.splice(index, 1); // directly mutates the state array
            setPlaylist(playlist);     // pass array to setter - won't trigger re-render
        } 
    };

    // JSX for the App component
    return (
        <div className="container">
            <Header appName={appName}>
                <p>Favorite songs marked with a star</p>
            </Header>
            <main className="main-content">
                <Playlist 
                    songs={playlist} 
                    onDelete={handleDeleteSong} 
                />
                {showForm ? (
                    <SongForm 
                        onAdd={handleAddSong} 
                        onCancel={handleHideForm}
                    />
                ) : (
                    <button type="button" onClick={handleShowForm}>Add Song</button>
                )}
            </main>   
            <Footer appName={appName} />
        </div>
    );
};

export default App;