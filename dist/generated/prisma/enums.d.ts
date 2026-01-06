export declare const OrderType: {
    readonly BUY: "BUY";
    readonly SELL: "SELL";
};
export type OrderType = (typeof OrderType)[keyof typeof OrderType];
export declare const OrderStyle: {
    readonly MARKET: "MARKET";
    readonly LIMIT: "LIMIT";
};
export type OrderStyle = (typeof OrderStyle)[keyof typeof OrderStyle];
export declare const OrderStatus: {
    readonly NEW: "NEW";
    readonly PLACED: "PLACED";
    readonly EXECUTED: "EXECUTED";
    readonly REJECTED: "REJECTED";
};
export type OrderStatus = (typeof OrderStatus)[keyof typeof OrderStatus];
//# sourceMappingURL=enums.d.ts.map