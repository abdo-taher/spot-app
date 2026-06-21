import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Artist } from '../../artists/entities/artist.entity';
import { Playlist } from '../../playlists/entities/playlist.entity';

@Entity('songs')
export class Song {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column()
  artist: string;

  @Column()
  duration: string;

  @Column('jsonb', { nullable: true })
  clips: {
    name: string;
    url: string;
  }[];

  @ManyToOne(() => Artist, (artist) => artist.songs, {
    nullable: true,
    onDelete: 'SET NULL',
  })
  artistInfo: Artist;

  @ManyToMany(() => Playlist, (playlist) => playlist.songs)
  playlists: Playlist[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}