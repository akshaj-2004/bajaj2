import { prisma } from '../lib/prisma.js';
export const getInstruments = async (req, res) => {
    try {
        const instruments = await prisma.instrument.findMany();
        res.json(instruments);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch instruments' });
    }
};
//# sourceMappingURL=instrumentController.js.map