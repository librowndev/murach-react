import './Playlist.css';

const Playlist = ({ songs, onDelete }) => {
    // state to hold the song to delete

    
    // get the ref and handlers for a dialog


    // event handler for delete button
    const handleDelete = (song) => {

    };

    // event handler for confirm button
    const handleConfirm = () => {

    };

    // event handler for cancel button
    const handleCancel = () => {

    };

    return ( 
        <>
            <ul className="song-list">
                {songs.map((song) => (
                    <li key={song.id} className="song">
                        <span className="list-text">
                            {song.title} by {song.artist} ({song.year})
                            {song.fave && <span>&#9733;</span>}
                        </span>
                        <button className="list-button"
                            type="button"
                            onClick={() => handleDelete(song)}>
                            Delete
                        </button>
                    </li>
                ))}
            </ul>

            <dialog>
                <p>Delete?</p>
                <menu>
                    <button type="button" onClick={handleCancel}>Cancel</button>
                    <button type="button" onClick={handleConfirm}>Confirm</button>
                </menu>
            </dialog>
        </>  
        
    );
};

export default Playlist;