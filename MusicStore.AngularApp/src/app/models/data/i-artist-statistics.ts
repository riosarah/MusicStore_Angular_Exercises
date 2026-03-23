import { IdType } from "@app/models/i-key-model";
export interface IArtistStatistics {
    artistId: IdType;
    artistName: string;
    albumCount: number;
    trackCount: number;
    totalTimeInMs: number;
    totalPrice: number;
}