import express from 'express';
import { cacheMiddleware } from './middleware.js';
const app = express();
const PORT = 8080;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
app.get('/users', cacheMiddleware("users"), async (req, res) => {
    res.send('User details');
    const data = 'Shubham';
    await req.app.get("redis").set(`users:${req.originalUrl}`, JSON.stringify(data), { EX: 1000 });
});
app.get('/users12', cacheMiddleware("users12"), async (req, res) => {
    res.send('User details');
    const data = 'Shubham';
    await req.app.get("redis").set(`users12:${req.originalUrl}`, JSON.stringify(data), { EX: 1000 });
});
app.post('/users', (req, res) => {
    res.send('User created');
});
app.delete('/users/id', (req, res) => {
    res.send('User deleted');
});
