import './Playlist.css';

const Playlist = ({ songs }) => (   
    <ul className="song-list">
        {songs.map((song) => (
            <li key={song.id} className="song">
                {song.title} by {song.artist} ({song.year})
                {song.fave && <span>&#9733;</span>}
            </li>
        ))}
    </ul>
);

export default Playlist;