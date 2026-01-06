import type { Request, Response } from 'express';
import { prisma } from '../lib/prisma.js';
import type { TransactionClient } from '../../generated/prisma/internal/prismaNamespace';

export const placeOrder = async (req: Request, res: Response) => {
    const { symbol, type, style, quantity, price } = req.body;

    if (!symbol || !type || !style || !quantity || quantity <= 0) {
        res.status(400).json({ error: 'Invalid input' });
        return;
    }

    if (style === 'LIMIT' && !price) {
        res.status(400).json({ error: 'Price is required for LIMIT orders' });
        return;
    }

    try {
        const instrument = await prisma.instrument.findUnique({
            where: { symbol }
        });

        if (!instrument) {
            res.status(404).json({ error: 'Instrument not found' });
            return;
        }


        const result = await prisma.$transaction(async (tx: TransactionClient) => {
            const order = await tx.order.create({
                data: {
                    symbol,
                    type,
                    style,
                    quantity,
                    price: price || null,
                    status: 'NEW'
                }
            });

            if (style === 'MARKET') {
                const executionPrice = instrument.lastTradedPrice;

                await tx.trade.create({
                    data: {
                        symbol,
                        quantity,
                        price: executionPrice,
                        type,
                        timestamp: new Date()
                    }
                });

                const existingPortfolioItem = await tx.portfolioItem.findUnique({
                    where: { symbol }
                });

                if (type === 'BUY') {
                    if (existingPortfolioItem) {
                        const totalCost = (existingPortfolioItem.quantity * existingPortfolioItem.averagePrice) + (quantity * executionPrice);
                        const totalQuantity = existingPortfolioItem.quantity + quantity;
                        const newAveragePrice = totalCost / totalQuantity;

                        await tx.portfolioItem.update({
                            where: { symbol },
                            data: {
                                quantity: totalQuantity,
                                averagePrice: newAveragePrice
                            }
                        });
                    } else {
                        await tx.portfolioItem.create({
                            data: {
                                symbol,
                                quantity,
                                averagePrice: executionPrice
                            }
                        });
                    }
                } else if (type === 'SELL') {
                    if (!existingPortfolioItem || existingPortfolioItem.quantity < quantity) {
                        throw new Error('Insufficient holdings');
                    }

                    const newQuantity = existingPortfolioItem.quantity - quantity;
                    if (newQuantity === 0) {
                        await tx.portfolioItem.delete({ where: { symbol } });
                    } else {
                        await tx.portfolioItem.update({
                            where: { symbol },
                            data: { quantity: newQuantity }
                        });
                    }
                }

                const executedOrder = await tx.order.update({
                    where: { id: order.id },
                    data: {
                        status: 'EXECUTED',
                        price: executionPrice
                    }
                });

                return executedOrder;

            } else {
                const placedOrder = await tx.order.update({
                    where: { id: order.id },
                    data: { status: 'PLACED' }
                });
                return placedOrder;
            }
        });

        res.status(201).json(result);

    } catch (error: any) {
        if (error.message === 'Insufficient holdings') {
            res.status(400).json({ error: 'Insufficient holdings' });
        } else {
            console.error(error);
            res.status(500).json({ error: 'Failed to place order' });
        }
    }
};

export const getOrderStatus = async (req: Request, res: Response) => {
    const { orderId } = req.params;
    if (!orderId) {
        res.status(400).json({ error: 'Order ID is required' });
        return;
    }
    try {
        const order = await prisma.order.findUnique({
            where: { id: parseInt(orderId) }
        });

        if (!order) {
            res.status(404).json({ error: 'Order not found' });
            return;
        }

        res.json(order);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch order status' });
    }
};
