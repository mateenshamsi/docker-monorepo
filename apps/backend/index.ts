import express from 'express';
import prisma from 'db/client';

const app = express();
const port = 3000;
app.get('/', async (req, res) => {
    const users = await prisma.user.findMany();
    res.json(users);
});
app.post('/user', async (req, res) => {
    const newUser = await prisma.user.create({
           data: { 
            name: 'New User',
            email: `user${Date.now()}@example.com`
        }
    });
    res.json(newUser);
}) 
app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});
