import type { Movie } from './Movie';

// use a property from Movie and add new ones
export type Quote = Pick<Movie, 'year'> & {
    movie: string;
    quote: string;  
}