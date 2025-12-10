import type { IAddress } from "./address";

export interface ICustomer {
    customerId: number;
    storeId: number;
    firstName: string;
    lastName: string;
    email?: string;
    address: IAddress;
    active: boolean;
    createDate: Date;
    lastUpdate?: Date;
}