// import the useState hook
import { useState } from 'react';

// import the Input component
import Input from './Input';
import Button from './Button';

const SongForm = ({ onAdd, onCancel }) => {   
    // state for song form fields
    const [title, setTitle] = useState('');
    const [artist, setArtist] = useState('');
    const [year, setYear] = useState('');
    const [fave, setFave] = useState(false);

    // event handler for form submission
    const handleSubmit = (e) => {
        e.preventDefault();                      // prevent page reload
        onAdd({ title, artist, year, fave });    // pass song data to onAdd
    };

    return (
        <form className="border rounded-lg" onSubmit={handleSubmit}>
            <h2 className="text-2xl mt-5">Add Song</h2>
            <Input 
                name="title"
                label="Title:"
                required 
                autoFocus
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <Input 
                name="artist" 
                label="Artist:"
                required 
                value={artist}
                onChange={(e) => setArtist(e.target.value)}
            />

            <Input 
                type="number"
                name="year" 
                label="Year:"
                required 
                value={year}
                onChange={(e) => setYear(e.target.value)}
            />

            <Input 
                type="checkbox" 
                name="fave" 
                label="Favorite:"
                checked={fave}
                onChange={(e) => setFave(e.target.checked)}
            />

            <div className="flex gap-2 justify-center mb-4">
                <Button type="submit">Add</Button>
                <Button type="button" onClick={onCancel}>Cancel</Button>
            </div>
        </form>
    );
};

export default SongForm;