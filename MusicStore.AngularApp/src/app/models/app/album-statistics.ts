import { IdType } from "../i-key-model";
export interface IAlbumstatistics {
  albumId: IdType;
  albumName: string;
  artistId: IdType;
  artistName: string;
  totalTracks: number;
  totalTimeInMs: number;
  totalPrize: number;
}
