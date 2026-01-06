import { prisma } from '../lib/prisma.js';
export const getTrades = async (req, res) => {
    try {
        const trades = await prisma.trade.findMany({
            orderBy: {
                timestamp: 'desc'
            }
        });
        res.json(trades);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch trades' });
    }
};
//# sourceMappingURL=tradeController.js.map