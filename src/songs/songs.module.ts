import { Module } from '@nestjs/common';
import { SongsService } from './songs.service';
import { SongsController } from './songs.controller';
import { connection } from 'src/common/constatnts/connection';

@Module({
  providers: [
    SongsService,
    {
      provide: "CONNECTION",
      useValue: connection,
    }
  ],
  controllers: [SongsController]
})
export class SongsModule {}
