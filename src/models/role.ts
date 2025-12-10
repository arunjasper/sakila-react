export interface IRole {
    roleId: number;
    level: string;
    description: string;
    admin: boolean;
    lastUpdate?: Date;
}