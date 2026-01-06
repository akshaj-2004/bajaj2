import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { getInstruments } from './controllers/instrumentController.js';
import { placeOrder, getOrderStatus } from './controllers/orderController.js';
import { getTrades } from './controllers/tradeController.js';
import { getPortfolio } from './controllers/portfolioController.js';
dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;
app.use(cors());
app.use(express.json());
// Routes
app.get('/api/v1/instruments', getInstruments);
app.post('/api/v1/orders', placeOrder);
app.get('/api/v1/orders/:orderId', getOrderStatus);
app.get('/api/v1/trades', getTrades);
app.get('/api/v1/portfolio', getPortfolio);
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
//# sourceMappingURL=index.js.map