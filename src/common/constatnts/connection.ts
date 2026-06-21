export const connection: CONNECTION = {
    CONNECTION_STRING: process.env.CONNECTION_STRING || 'postgresql://postgres:password@localhost:5432/mydatabase',
    DB_HOST: process.env.DB_HOST || 'localhost',
    DB_PORT: parseInt(process.env.DB_PORT || '5432', 10),
    DB_USERNAME: process.env.DB_USERNAME || 'postgres',
    DB_PASSWORD: process.env.DB_PASSWORD || 'password',
    DB_NAME: process.env.DB_NAME || 'mydatabase',
}

export type CONNECTION = {
    CONNECTION_STRING: string;
    DB_HOST: string;
    DB_PORT: number;
    DB_USERNAME: string;
    DB_PASSWORD: string;
    DB_NAME: string;
}