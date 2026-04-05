// import the useState hook


// import the Input component
import Input from './Input';

// import the CSS for the form
import './SongForm.css';

const SongForm = ({ onAdd, onCancel }) => {   
    // state for song form fields

    // event handler for form submission

    return (
        <form className="song-form" onSubmit={null}>
            <h2>Add Song</h2>
            <Input 
                name="title"
                label="Title:"
                required 
                autoFocus
            />

            <Input 
                name="artist" 
                label="Artist:"
                required 
            />

            <Input 
                type="number"
                name="year" 
                label="Year:"
                required 
            />

            <Input 
                type="checkbox" 
                name="fave" 
                label="Favorite:"
            />

            <div className="song-buttons">
                <button type="submit">Add</button>
                <button type="button" onClick={null}>Cancel</button>
            </div>
        </form>
    );
};

export default SongForm;