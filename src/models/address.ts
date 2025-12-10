export interface IAddress {
    addressId: number;
    address: string;
    address2?: string;
    district: string;
    city: string;
    postalCode?: string;
    phone: string;
    location: any;
    lastUpdate?: Date;
}