import type { Request, Response } from 'express';
import { prisma } from '../lib/prisma.js';

export const getInstruments = async (req: Request, res: Response) => {
    try {
        const instruments = await prisma.instrument.findMany();
        res.json(instruments);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch instruments' });
    }
};
