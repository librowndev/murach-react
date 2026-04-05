import { useState } from 'react';
import { useTimer } from '../../hooks/useTimer';
import './MovieQuotes.css';

import type { Quote } from '../../types/Quote';

const MovieQuotes = ({ quotes }: { quotes: Quote[] }) => {
    // state to track the index of the current quote
    // Initialize with 0 to show the first quote
    const [index, setIndex] = useState<number>(0);

    // Advance the quote index every 5 seconds
    useTimer(() => {
        if (quotes && quotes.length > 0) {
            setIndex((prevIndex) => (prevIndex + 1) % quotes.length);
        }
    }, 5000);

    // Handle empty quotes array
    if (!quotes || quotes.length === 0) return <p>No quotes available.</p>;

    // Get the current quote based on the index
    const current = quotes[index];

    return (
        <div className="movie-quotes">
            <blockquote className="quote">
                "{current.quote}"
            </blockquote>
            <p className="movie-info">
                — <strong>{current.movie}</strong> ({current.year})
            </p>
        </div>
    );
};

export default MovieQuotes;