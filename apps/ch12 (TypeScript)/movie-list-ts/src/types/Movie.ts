
// type that represents a movie
export interface Movie {
    id: number;
    name: string;
    year: number;
}

// type that represents a movie that's selected for an action
export interface SelectedMovie extends Movie {
    mode: 'edit' | 'delete';
}

// function type for when a movie is selected
export type OnMovieSelect = (movie: Movie, mode: 'edit' | 'delete') => void;