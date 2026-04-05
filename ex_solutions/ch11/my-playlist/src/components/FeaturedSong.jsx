import { useMemo } from "react";

// dummy song data
const songData = [
    { duration: "3:45", popularity: 85, label: "Columbia Records" },
    { duration: "4:20", popularity: 92, label: "Atlantic Records" },
    { duration: "2:55", popularity: 78, label: "Universal Music Group" },
    { duration: "5:10", popularity: 66, label: "Sony Music" },
    { duration: "3:30", popularity: 74, label: "Warner Records" }
];

// a function that simulates an expensive operation
const getFeaturedSongData = (id) => {
    // simulate and log a delay of 3 seconds
    console.log("Getting featured song data... (expensive operation - 3 seconds)");
    let startTime = performance.now();
    while (performance.now() - startTime < 3000) { }
    console.log("Data retrieval finished");

    // In a real app, you'd use the id to fetch the data. Here,
    // the code just subtracts 1 from id to get an index for the dummy
    // data. If that value is out of bounds, it gets a random index.
    const defaultIndex = id - 1;
    const index = (defaultIndex < 0 || defaultIndex >= songData.length)
        ? Math.floor(Math.random() * songData.length)
        : defaultIndex;
    return songData[index];
};

const FeaturedSong = ({ song }) => {
    if (!song) return null;

    // memoize the data returned by the expensive function
    const data = useMemo(
        () => getFeaturedSongData(song.id),    // fn that returns the value to memoize
        [song.id]                              // dependency array
    );

    return (
        <div className="featured-song">
            <h2>Featured Song</h2>
            <p>{song.title} by {song.artist} ({song.year})</p>
            <p>Duration: {data.duration}</p>
            <p>Popularity score: {data.popularity}</p>
            <p>Label: {data.label}</p>
        </div>
    );
};

export default FeaturedSong;
