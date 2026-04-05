// action constants
const ACTIONS = {
    ADD: 'ADD_SONG',
    DELETE: 'DELETE_SONG'
};

// default initial state
const playlistInitialState = {
    playlist: []
};

// reducer function
const playlistReducer = (state, action) => {
    switch (action.type) {
        
        case ACTIONS.ADD: {
            const maxId = state.playlist.reduce(
                (max, song) => (song.id > max ? song.id : max), 0);
            const newSong = { ...action.payload, id: maxId + 1 };
            return { ...state, playlist: [...state.playlist, newSong] };
        }
            
        case ACTIONS.DELETE: {
            return {
                ...state,
                playlist: state.playlist.filter(song => song.id !== action.payload)
            };
        }
            
        default: {
            return state;
        }
    }
};

// export action constants, initial state object, and reducer function
export { ACTIONS, playlistInitialState, playlistReducer };