import { prisma } from "../src/lib/prisma.js";

async function main() {
    const instruments = [
        { symbol: 'AAPL', lastTradedPrice: 150.0 },
        { symbol: 'GOOGL', lastTradedPrice: 2800.0 },
        { symbol: 'TSLA', lastTradedPrice: 700.0 },
        { symbol: 'BAJAJ', lastTradedPrice: 1500.0 },
    ];

    console.log('Start seeding ...');
    for (const i of instruments) {
        const instrument = await prisma.instrument.upsert({
            where: { symbol: i.symbol },
            update: {},
            create: {
                symbol: i.symbol,
                lastTradedPrice: i.lastTradedPrice,
            },
        });
        console.log(`Created instrument with id: ${instrument.symbol}`);
    }
    console.log('Seeding finished.');
}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });
