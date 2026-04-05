// Action constants
const ACTIONS = {
    ADD: 'ADD_MOVIE',
    SELECT: 'SELECT_MOVIE',
    EDIT: 'EDIT_MOVIE',
    DELETE: 'DELETE_MOVIE',
    CANCEL: 'CANCEL',
};

// object that contains the default initial state
const movieInitialState = {
    movies: [],
    selectedMovie: null,
};

// reducer function
const movieReducer = (state, action) => {
    switch (action.type) {
        case ACTIONS.ADD:
            return { ...state, movies: [...state.movies, action.payload] };
        case ACTIONS.SELECT:
            return { 
                ...state, 
                selectedMovie: { ...action.payload.movie, mode: action.payload.mode } 
            };
        case ACTIONS.EDIT:
            return {
                ...state,                           
                movies: state.movies.map(movie =>   
                    movie.id === action.payload.id ? action.payload : movie
                ),
                selectedMovie: null,                
            };
        case ACTIONS.DELETE:
            return {
                ...state,
                movies: state.movies.filter(movie => movie.id !== action.payload),
                selectedMovie: null,
            };
        case ACTIONS.CANCEL:
            return { ...state, selectedMovie: null };
        default:
            return state;
    }
};

// export initial state object, reducer function, and action constants
export { movieInitialState, movieReducer, ACTIONS };