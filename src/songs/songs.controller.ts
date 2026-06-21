import { Body, Controller, Delete, Get, HttpException, HttpStatus, Param, ParseIntPipe, Post, Put } from '@nestjs/common';
import { SongsService } from './songs.service';
import { CreateSongsDto } from './dto/create-songs-dto';
import { UpdateSongsDto } from './dto/update-songs-dto';

@Controller('songs')
export class SongsController {

    constructor(private readonly songsService: SongsService) {}

    
    @Get()
    getAllSongs() {
        return this.songsService.getAllSongs();
    }

    @Get(':id')
    getSongById(@Param('id', new ParseIntPipe({errorHttpStatusCode: HttpStatus.BAD_REQUEST})) id: number) {
        try{
            return this.songsService.getSongById(id);
        }catch(error){
            console.error(`Error fetching song with ID ${id}:`, error);
            throw new HttpException('Internal Server Error', HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @Post()
    createSong(@Body() createSongDto: CreateSongsDto) {
        return this.songsService.createSong(createSongDto);
    }

    @Put(':id')
    updateSong(@Param('id', new ParseIntPipe({errorHttpStatusCode: HttpStatus.BAD_REQUEST })) id: number, @Body() updateSongDto: UpdateSongsDto) {
        return this.songsService.updateSong(id, updateSongDto);
    }

    @Delete(':id')
    deleteSong(@Param('id', ParseIntPipe) id: number) {
        return this.songsService.deleteSong(id);
    }

}
