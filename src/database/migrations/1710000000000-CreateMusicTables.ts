import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateMusicTables1710000000000 implements MigrationInterface {
  name = 'CreateMusicTables1710000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "users" (
        "id" SERIAL NOT NULL,
        "name" character varying NOT NULL,
        "email" character varying NOT NULL,
        "password" character varying NOT NULL,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "UQ_users_email" UNIQUE ("email"),
        CONSTRAINT "PK_users_id" PRIMARY KEY ("id")
      )
    `);

    await queryRunner.query(`
      CREATE TABLE "artists" (
        "id" SERIAL NOT NULL,
        "name" character varying NOT NULL,
        "bio" character varying,
        "imageUrl" character varying,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_artists_id" PRIMARY KEY ("id")
      )
    `);

    await queryRunner.query(`
      CREATE TABLE "songs" (
        "id" SERIAL NOT NULL,
        "title" character varying NOT NULL,
        "artist" character varying NOT NULL,
        "duration" character varying NOT NULL,
        "clips" jsonb,
        "artistInfoId" integer,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_songs_id" PRIMARY KEY ("id")
      )
    `);

    await queryRunner.query(`
      CREATE TABLE "playlists" (
        "id" SERIAL NOT NULL,
        "name" character varying NOT NULL,
        "description" character varying,
        "isPublic" boolean NOT NULL DEFAULT false,
        "userId" integer,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_playlists_id" PRIMARY KEY ("id")
      )
    `);

    await queryRunner.query(`
      CREATE TABLE "playlist_songs" (
        "playlistId" integer NOT NULL,
        "songId" integer NOT NULL,
        CONSTRAINT "PK_playlist_songs" PRIMARY KEY ("playlistId", "songId")
      )
    `);

    await queryRunner.query(`
      ALTER TABLE "songs"
      ADD CONSTRAINT "FK_songs_artist"
      FOREIGN KEY ("artistInfoId") REFERENCES "artists"("id")
      ON DELETE SET NULL
    `);

    await queryRunner.query(`
      ALTER TABLE "playlists"
      ADD CONSTRAINT "FK_playlists_user"
      FOREIGN KEY ("userId") REFERENCES "users"("id")
      ON DELETE CASCADE
    `);

    await queryRunner.query(`
      ALTER TABLE "playlist_songs"
      ADD CONSTRAINT "FK_playlist_songs_playlist"
      FOREIGN KEY ("playlistId") REFERENCES "playlists"("id")
      ON DELETE CASCADE
    `);

    await queryRunner.query(`
      ALTER TABLE "playlist_songs"
      ADD CONSTRAINT "FK_playlist_songs_song"
      FOREIGN KEY ("songId") REFERENCES "songs"("id")
      ON DELETE CASCADE
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "playlist_songs" DROP CONSTRAINT "FK_playlist_songs_song"`);
    await queryRunner.query(`ALTER TABLE "playlist_songs" DROP CONSTRAINT "FK_playlist_songs_playlist"`);
    await queryRunner.query(`ALTER TABLE "playlists" DROP CONSTRAINT "FK_playlists_user"`);
    await queryRunner.query(`ALTER TABLE "songs" DROP CONSTRAINT "FK_songs_artist"`);

    await queryRunner.query(`DROP TABLE "playlist_songs"`);
    await queryRunner.query(`DROP TABLE "playlists"`);
    await queryRunner.query(`DROP TABLE "songs"`);
    await queryRunner.query(`DROP TABLE "artists"`);
    await queryRunner.query(`DROP TABLE "users"`);
  }
}