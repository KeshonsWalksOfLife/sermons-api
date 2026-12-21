import { Request, Response } from 'express';
import * as SermonDao from './sermons.dao';

// GET /sermons or GET /sermons?sermonsId=?
export const readSermons = async (req: Request, res: Response) => {
    try {
        const sermonId = parseInt(req.query.sermonId as string);

        // If no Id (NaN) > all sermons, or listing one number 
        const sermons = Number.isNaN(sermonId)
            ? await SermonDao.readSermons()
            : await SermonDao.readSermonById(sermonId);

        res.status(200).json(sermons);
    }
    catch (error) {
        console.error('[sermons.controller][readSermons][Error]', error);
        res.status(500).json({
            message: 'Error getting sermons'
        });
    }
};

// GET /sermons/search/:term 
export const searchSermons = async (req: Request, res: Response) => {
    try {
        // % on both sides which contains the search term
        const term = '%' + (req.params.term as string) + '%';
        const sermons = await SermonDao.searchSermons(term);
        res.status(200).json(sermons);
    } catch (error) {
        console.error('[sermons.controller][searchSermons][Error]', error);
        res.status(500).json({
            message: 'Error searching for sermons'
        });
    }
};

// VALIDATION CHECKER for CRUD Operations
// Returns an Error Message or if null, it is ok
const validateSermon = (body: any): string | null => {
    if (!body.title || !body.speaker || !body.datePublished) {
        return 'title, speaker, and datePublished are required';
    }
    return null;
};

// POST /sermons
export const createSermon = async (req: Request, res: Response) => {
    try {
        const problem = validateSermon(req.body);
        if (problem) {
            // Return 400 Bad Client Request
            res.status(400).json({ message: problem });
            return;
        }
        const result = await SermonDao.createSermon(req.body);
        res.status(201).json(result);
    } catch (error) {
        console.error('[sermons.controller][createSermon][Error]', error);
        res.status(500).json({ message: 'Error creating new sermon' });
    }
};

// PUT /sermons (sermonId goes in the body)
export const updateSermon = async (req: Request, res: Response) => {
    try {
        const problem = validateSermon(req.body);

        if (problem || !req.body.sermonId) {
            res.status(400).json({ message: problem ?? 'sermonId is required' });
            return;
        }

        const result = await SermonDao.updateSermon(req.body);
        res.status(200).json(result);
    } catch (error) {
        console.error('[sermons.controller][updateSermon][Error]', error);
        res.status(500).json({ message: 'Error updating sermon' });
    }
};

// DELETE /sermons/:sermonsId
export const deleteSermon = async (req: Request, res: Response) => {
    try {
        const sermonId = parseInt(req.params.sermonId as string);

        if (Number.isNaN(sermonId)) {
            res.status(400).json({ message: 'sermonId must be a number' });
            return;
        }

        const result = await SermonDao.deleteSermon(sermonId);
        res.status(200).json(result);
    } catch (error) {
        console.error('[sermons.controller][deleteSermon][Error]', error);
        res.status(500).json({ message: 'Error deleting a sermon' });
    }
};