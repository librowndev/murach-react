// import the CSS for the App component
import './App.css';

// app name to display in the header and footer
const appName = 'My Playlist';

// array of songs to display in the playlist
const songs = [
    { id: 1, title: "Espresso", artist: "Sabrina Carpenter", year: 2024 },
    { id: 2, title: "Electric Feel", artist: "MGMT", year: 2007 },
    { id: 3, title: "Come As You Are", artist: "Nirvana", year: 1991 },
    { id: 4, title: "Dancing Queen", artist: "ABBA", year: 1976 }
];

const App = () => {
    // JSX for the App component
    return (
        <div className="container">
            <header className="header">
                <h1>{appName}</h1>
            </header>
            <main className="main-content">
                <ul className="song-list">
                    {songs.map((song) => (
                        <li className="song">
                            {song.title} by {song.artist} ({song.year})
                        </li>
                    ))}
                </ul>
            </main>   
            <footer className="footer">
                <p>© {appName}. All rights reserved.</p>
            </footer>
        </div>
    );
};

export default App;