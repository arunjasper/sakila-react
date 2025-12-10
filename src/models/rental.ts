export interface IRental {
    rentalId: number;
    rentalDate: Date;
    inventoryId: number;
    customerId: number;
    returnDate?: Date;
    staffId: number;
    title?:string;
    customerFirstName?: string;
    customerLastName?:string;
    staffFirstName?:string;
    staffLastName?:string;
}