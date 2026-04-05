import Button from './Button.jsx';

const Playlist = ({ songs, onDelete }) => {
    return (   
        <ul className="song-list">
            {songs.map((song) => (
                <li key={song.id} className="
                        border rounded-lg bg-indigo-100 my-3 p-3
                        flex flex-row justify-between items-center">
                    <span className="list-text">
                        {song.title} by {song.artist} ({song.year})
                        {song.fave && <span className="p-1">&#9733;</span>}
                    </span>
                    <Button 
                        type="button"
                        onClick={() => onDelete(song.id)}>
                        Delete
                    </Button>
                </li>
            ))}
        </ul>
    );
};

export default Playlist;