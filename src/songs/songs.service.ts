import { Inject } from '@nestjs/common';
import { CreateSongsDto } from './dto/create-songs-dto';
import { UpdateSongsDto } from './dto/update-songs-dto';
import type { CONNECTION } from 'src/common/constatnts/connection';

export class SongsService {
    constructor(   
        @Inject('CONNECTION')
        private connection: CONNECTION
    ) {}
    private readonly songs = [
        { id: 1, title: 'Song 1', artist: 'Artist 1' , 'duration': '3:45', clips: [{ 'startTime': '00:00', 'endTime': '00:30' }, { 'startTime': '01:00', 'endTime': '01:30' }]},
        { id: 2, title: 'Song 2', artist: 'Artist 2' , 'duration': '4:10', clips: []},
        { id: 3, title: 'Song 3', artist: 'Artist 3' , 'duration': '3:20' ,clips: [{ 'startTime': '00:00', 'endTime': '00:30' }, { 'startTime': '01:00', 'endTime': '01:30' }]},
    ];  
    getAllSongs() {
        console.log(`Connection String: ${this.connection.CONNECTION_STRING}`);
        return this.songs;
    }

    getSongById(id: number): Object | undefined {
        if(!Number.isInteger(id) || id <= 0) {
            throw new Error('Invalid song ID. It must be a positive integer.');
        }
        return this.songs.find(song => song.id === id);
    }

    createSong(createSongDto: CreateSongsDto) : Object {
        const newSong = {
            id: this.songs.length + 1,
            title: createSongDto.title,
            artist: createSongDto.artist,
            duration: createSongDto.duration,
            clips: createSongDto.clips
        };
        this.songs.push(newSong);
        return newSong;
    }

    updateSong(id: number, updateSongDto: UpdateSongsDto): Object | null {
        const song = this.songs.find(song => song.id === id);
        if (song) {
            song.title = updateSongDto.title;
            song.artist = updateSongDto.artist;
            song.duration = updateSongDto.duration;
            song.clips = updateSongDto.clips;
            return song;
        }
        return null;
    }

    deleteSong(id: number): Object | null {
        const index = this.songs.findIndex(song => song.id === id);
        if (index !== -1) {
            return this.songs.splice(index, 1)[0];
        }
        return null;
    }
}
