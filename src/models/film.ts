export interface IFilm {
    filmId: number;
    title: string;
    description: string;
    releaseYear: number;
    languageId: number;
    language?:string;
    originalLanguageId?: number;
    originalLanguage?: string;
    rentalDuration: number;
    rentalRate: number;
    length: number;
    replacementCost: number;
    rating: string;
    specialFeatures: string[];
    lastUpdate?: Date;
    
}

