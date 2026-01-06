import type { Request, Response } from 'express';
import { prisma } from '../lib/prisma.js';

export const getPortfolio = async (req: Request, res: Response) => {
    try {
        const portfolio = await prisma.portfolioItem.findMany({
            include: {
                instrument: true
            }
        });

        const portfolioWithValue = portfolio.map((item: any) => ({
            symbol: item.symbol,
            quantity: item.quantity,
            averagePrice: item.averagePrice,
            currentValue: item.quantity * item.instrument.lastTradedPrice
        }));

        res.json(portfolioWithValue);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch portfolio' });
    }
};
