export interface IPayment {
    paymentId: number;
    customerId: number;
    staffId: number;
    rentalId: number;
    amount: number;
    paymentDate: Date;
    lastUpdate?: Date;
}