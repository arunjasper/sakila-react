export class Api {
    private static url = 'http://localhost:2400'; // todo: should be received from ENV
    public static moviesUrl: string = this.url + '/films';
    public static actorsUrl: string = this.url + '/actors';
    public static filmActorsUrl: string = this.url + '/films/actor'
    public static categoriesUrl: string = this.url + '/categories';
    public static storesUrl: string = this.url + '/stores';
    public static rentalsUrl: string = this.url + '/rentals';
    public static customerRentalUrl: string = this.url + '/rentals/customer';
    public static customersUrl: string = this.url + '/customers';
}
