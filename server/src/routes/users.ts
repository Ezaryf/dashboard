import { Router, Request, Response } from 'express';
import { pool } from '../db';
import { ResultSetHeader, RowDataPacket } from 'mysql2';

const router = Router();

// Get all users
router.get('/', async (req: Request, res: Response) => {
    try {
        const [rows] = await pool.query('SELECT * FROM users');
        res.json(rows);
    } catch (error) {
        console.error('Error fetching users:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// Create user
router.post('/', async (req: Request, res: Response) => {
    const { id, name, email, role, status, avatar } = req.body;
    try {
        await pool.query(
            'INSERT INTO users (id, name, email, role, status, avatar) VALUES (?, ?, ?, ?, ?, ?)',
            [id, name, email, role, status, avatar]
        );
        res.status(201).json({ message: 'User created successfully' });
    } catch (error) {
        console.error('Error creating user:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// Update user
router.put('/:id', async (req: Request, res: Response) => {
    const { id } = req.params;
    const { name, email, role, status, avatar } = req.body;
    try {
        await pool.query(
            'UPDATE users SET name = ?, email = ?, role = ?, status = ?, avatar = ? WHERE id = ?',
            [name, email, role, status, avatar, id]
        );
        res.json({ message: 'User updated successfully' });
    } catch (error) {
        console.error('Error updating user:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// Delete user
router.delete('/:id', async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        await pool.query('DELETE FROM users WHERE id = ?', [id]);
        res.json({ message: 'User deleted successfully' });
    } catch (error) {
        console.error('Error deleting user:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

export default router;
