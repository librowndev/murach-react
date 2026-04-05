// import the useState hook
import { useState } from 'react';
import { useReducer } from 'react';

import { playlistInitialState, playlistReducer, ACTIONS as P } from './reducers/playlistReducer';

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

// initializer to update the initial state with the array of songs
const initializer = (state) => {
    return {...state, playlist: initialSongs};
};

const App = () => {
    // reducer to track the playlist 
    const [state, dispatch] = useReducer(playlistReducer, playlistInitialState, initializer);

    // state to track whether to show the add song form
    const [showForm, setShowForm] = useState(false);

    // event handler to show the add song form
    const handleShowForm = () => setShowForm(true);

    // event handler to hide the add song form
    const handleHideForm = () => setShowForm(false);

    // event handler to add a new song to the playlist
    const handleAddSong = (newSong) => {
        dispatch({ type: P.ADD, payload: newSong })
        setShowForm(false);  // close the form after adding
    };

    // event handler to delete a song from the playlist
    const handleDeleteSong = (id) => {
        dispatch({ type: P.DELETE, payload: id });
    };

    // JSX for the App component
    return (
        <div className="container">
            <Header appName={appName}>
                <p>Favorite songs marked with a star</p>
            </Header>
            <main className="main-content">
                <Playlist 
                    songs={state.playlist} 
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