import { createContext, useContext, useReducer } from 'react';
import { playlistInitialState, playlistReducer, ACTIONS as P } from '../reducers/playlistReducer';

// create context with no default 
const PlaylistContext = createContext();                

// custom hook throws error if not used in provider
const usePlaylist = () => {
    const context = useContext(PlaylistContext);
    if (!context) {
        throw new Error('usePlaylist must be used within a PlaylistProvider');
    }
    return context;
};    

const PlaylistProvider = ({ children, initialSongs = [] }) => {
    // initializer function for the reducer: inject initial songs 
    const initializer = (state) => ({ ...state, playlist: initialSongs });

    // create reducer to work with playlist
    const [state, dispatch] = useReducer(playlistReducer, playlistInitialState, 
                                         initializer);

    // event handlers to work with songs
    const addSong = (newSong) => 
        dispatch({ type: P.ADD, payload: newSong });

    const deleteSong = (id) =>
        dispatch({ type: P.DELETE, payload: id });

    // object to assign to value attribute
    const value = {
        songs: state.playlist,
        onAdd: addSong,
        onDelete: deleteSong
    };

    return (
        <PlaylistContext value={value}>
            {children}
        </PlaylistContext>
    );
}

// export provider and custom hook
export { PlaylistProvider, usePlaylist };
