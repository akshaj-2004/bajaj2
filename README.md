# Trading API Wrapper

A simplified Trading API platform implemented in Node.js, TypeScript, and Prisma (PostgreSQL).

## Setup

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Environment Variables**:
    Create a `.env` file in the root directory with the following content:
    ```env
    DATABASE_URL="postgresql://user:password@host:port/database?sslmode=require"
    PORT=3000
    ```
    Replace `DATABASE_URL` with your actual PostgreSQL connection string.

3.  **Database Setup**:
    ```bash
    npx prisma db push
    npx prisma db seed
    ```

4.  **Run Application**:
    ```bash
    npm run dev
    ```

## API Endpoints

### Instruments
- `GET /api/v1/instruments`: List all available instruments.

### Orders
- `POST /api/v1/orders`: Place a new order.
    - Body: `{ "symbol": "AAPL", "type": "BUY", "style": "MARKET", "quantity": 10 }`
    - Body (Limit): `{ "symbol": "AAPL", "type": "BUY", "style": "LIMIT", "quantity": 10, "price": 145.0 }`
- `GET /api/v1/orders/:orderId`: Get order status.

### Trades
- `GET /api/v1/trades`: List executed trades.

### Portfolio
- `GET /api/v1/portfolio`: Get current portfolio holdings.

## Assumptions
- **Authentication**: Mocked/Skipped for simplicity.
- **Market Orders**: Executed immediately against the `lastTradedPrice` of the instrument.
- **Limit Orders**: Placed but not automatically executed (unless a matching mechanism is implemented later).
- **Short Selling**: Not explicitly prevented, but portfolio logic checks for sufficient quantity on SELL.
# bajaj2
