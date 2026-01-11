import express from 'express';
import * as user from './controller.ts';
const app = express();
app.use(express.json());
app.post('/api/user/login', user.postLogin);
