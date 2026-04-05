export type Song = {
    id: number;
    title: string;
    artist: string;
    year: number;
    fave?: boolean;
}

export type SongForAdd = Omit<Song, 'id'>;
