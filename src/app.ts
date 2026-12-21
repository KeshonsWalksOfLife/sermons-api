import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import sermonsRouter from './sermons/sermons.routes';

// Leading .env first so the port and database settings are available
dotenv.config();

const app = express();
const port = process.env.PORT;

// Reads the JSON requests body, form-encoded bodies
// Allows the Angular/React front end to call the API
// adds the security headers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(helmet());

app.use('/', sermonsRouter);

app.listen(port, () => {
    console.log(`Sermon Library API is listening at http://localhost:${port}`);
});