import './Playlist.css';
import type { Song } from '../types/Song';

type PlaylistProps = {
    songs: Song[];
    onDelete: (id: number) => void;
}

const Playlist = ({ songs, onDelete }: PlaylistProps) => {
    return (   
        <ul className="song-list">
            {songs.map((song: Song) => (
                <li key={song.id} className="song">
                    <span className="list-text">
                        {song.title} by {song.artist} ({song.year})
                        {song.fave && <span>&#9733;</span>}
                    </span>
                    <button className="list-button"
                        type="button"
                        onClick={() => onDelete(song.id)}>
                        Delete
                    </button>
                </li>
            ))}
        </ul>
    );
};

export default Playlist;