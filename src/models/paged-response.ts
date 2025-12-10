export interface IPagedResponse<T> {
    data: T;
    page: number;
    limit: number;
    totalPages: number;
}