import { OkPacket } from 'mysql';
import { execute } from '../services/mysql.connector';
import { Sermon } from './sermons.model';
import { sermonQueries } from './sermons.queries';

// Each function picks a query and hands it to execute()
// The values in each [ ] array fill the placeholder query's ? in order.

// Return All sermons from newest first
export const readSermons = async () => {
    return execute<Sermon[]>(sermonQueries.readSermons, []);
};

// Return One sermon by id 
export const readSermonById = async (sermonId: number) => {
    return execute<Sermon[]>(sermonQueries.readSermonById, [sermonId]);
};

// Return Search, search term fills all 3 columns (title, speaker, scripture)
export const searchSermons = async (term: string) => {
    return execute<Sermon[]>(sermonQueries.searchSermons, [term, term, term]);
};

// Return A New Sermon, OkPacket is MySQL's receipt.
// and it includes the new sermon's insertId
export const createSermon = async (sermon: Sermon) => {
    return execute<OkPacket>(sermonQueries.createSermon, [
        sermon.title, sermon.speaker, sermon.scripture, sermon.datePublished,
        sermon.durationMinutes, sermon.videoUrl, sermon.description,
    ]);
};

// Return a updated Sermon, 
// Same order as the SET list with sermonId last for where id = ?
export const updateSermon = async (sermon: Sermon) => {
    return execute<OkPacket>(sermonQueries.updateSermon, [
        sermon.title, sermon.speaker, sermon.scripture, sermon.datePublished,
        sermon.durationMinutes, sermon.videoUrl, sermon.description, sermon.sermonId
    ]);
};

// Return a delete sermon by its id
export const deleteSermon = async (sermonId: number) => {
    return execute<OkPacket>(sermonQueries.deleteSermon, [sermonId]);
};