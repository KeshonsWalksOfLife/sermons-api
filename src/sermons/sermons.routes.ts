import { Router } from 'express';
import * as SermonsController from './sermons.controller';

// Router matches each incoming URL and the methods to the controller
const router = Router();

router
    .route('/sermons')
    .get(SermonsController.readSermons)  // GET all or one sermonId
    .post(SermonsController.createSermon) // POST a new sermon


router
    .route('/sermons/search/:term')
    .get(SermonsController.searchSermons); // GET Search Term by title | speaker | scripture

router
    .route('/sermons/:sermonId')
    .get(SermonsController.readSermonById)
    .put(SermonsController.updateSermon)  // PUT an update 
    .delete(SermonsController.deleteSermon); // DELETE one id

export default router;