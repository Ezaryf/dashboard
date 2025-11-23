import { Router, Request, Response } from 'express';
import { pool } from '../db';
import { RowDataPacket } from 'mysql2';

const router = Router();

// Get all projects
router.get('/', async (req: Request, res: Response) => {
    try {
        const [rows] = await pool.query('SELECT * FROM projects');
        // TODO: Fetch assignees for each project if needed
        const projects = (rows as RowDataPacket[]).map(project => ({
            ...project,
            dueDate: project.due_date, // Map snake_case to camelCase
            assignees: [] // Placeholder for now
        }));
        res.json(projects);
    } catch (error) {
        console.error('Error fetching projects:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// Create project
router.post('/', async (req: Request, res: Response) => {
    const { id, name, description, status, dueDate, progress } = req.body;
    try {
        await pool.query(
            'INSERT INTO projects (id, name, description, status, due_date, progress) VALUES (?, ?, ?, ?, ?, ?)',
            [id, name, description, status, dueDate, progress]
        );
        res.status(201).json({ message: 'Project created successfully' });
    } catch (error) {
        console.error('Error creating project:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// Update project
router.put('/:id', async (req: Request, res: Response) => {
    const { id } = req.params;
    const { name, description, status, dueDate, progress } = req.body;
    console.log(`[PUT] Updating project ${id}`, { name, description, status, dueDate, progress });

    let formattedDate = dueDate;
    if (dueDate) {
        try {
            formattedDate = new Date(dueDate).toISOString().split('T')[0];
        } catch (e) {
            console.error('Invalid date format:', dueDate);
            // Fallback to original or handle error
        }
    }

    try {
        await pool.query(
            'UPDATE projects SET name = ?, description = ?, status = ?, due_date = ?, progress = ? WHERE id = ?',
            [name, description, status, formattedDate, progress, id]
        );
        res.json({ message: 'Project updated successfully' });
    } catch (error) {
        console.error('Error updating project:', error);
        res.status(500).json({ error: 'Internal Server Error', details: (error as any).message });
    }
});

// Delete project
router.delete('/:id', async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        await pool.query('DELETE FROM projects WHERE id = ?', [id]);
        res.json({ message: 'Project deleted successfully' });
    } catch (error) {
        console.error('Error deleting project:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

export default router;
