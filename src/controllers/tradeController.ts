import type { Request, Response } from 'express';
import { prisma } from '../lib/prisma.js';

export const getTrades = async (req: Request, res: Response) => {
    try {
        const trades = await prisma.trade.findMany({
            orderBy: {
                timestamp: 'desc'
            }
        });
        res.json(trades);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch trades' });
    }
};
