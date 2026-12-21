import { Request, RequestHandler, Response } from 'express';
import * as SermonDao from './sermons.dao';

// GET /sermons
export const readSermons: RequestHandler = async (req: Request, res: Response) => {
    try {
        const sermons = await SermonDao.readSermons();
        res.status(200).json(sermons);
    }
    catch (error) {
        console.error('[sermons.controller][readSermons][Error]', error);
        res.status(500).json({
            message: 'Error getting sermons'
        });
    }
};

// GET /sermons/:sermonId for one sermon
export const readSermonById: RequestHandler = async (req: Request, res: Response) => {
    try {
        const sermonId = parseInt(req.params.sermonId as string);

        if (Number.isNaN(sermonId)) {
            res.status(400).json({ message: 'sermonId must be a number' });
            return;
        }

        const sermons = await SermonDao.readSermonById(sermonId);
        if (sermons.length === 0) {
            res.status(404).json({ message: 'Sermon is not found' });
            return;
        }

        res.status(200).json(sermons[0]);
    } catch (error) {
        console.error('[sermons.controller][readSermonById][Error] ', error);
        res.status(500).json({ message: 'Error getting sermon by Id' })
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

// PUT /sermons/:sermonId (sermonId goes in the body)
export const updateSermon = async (req: Request, res: Response) => {
    try {
        const sermonId = parseInt(req.params.sermonId as string);
        if (Number.isNaN(sermonId)) {
            res.status(400).json({ message: 'sermonId must be a number' });
            return;
        }

        // Validating the CRUD inputs      
        const problem = validateSermon(req.body);
        if (problem) {
            res.status(400).json({ message: problem });
            return;
        }
        // DAO gets a completed sermon
        const sermon = { ...req.body, sermonId };
        const result = await SermonDao.updateSermon(sermon);

        if (result.affectedRows === 0) {
            res.status(404).json({ message: "Sermon is not found" });
            return;
        }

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