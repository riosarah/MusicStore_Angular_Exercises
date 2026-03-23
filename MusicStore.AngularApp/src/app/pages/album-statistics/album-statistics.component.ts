import { Component, OnInit } from "@angular/core";
import { IAlbumstatistics } from "../../models/app/album-statistics";
import { AlbumService } from "../../services/http/entities/app/album-service";
import { IAlbum } from "@app/models/entities/app/i-album";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";

@Component({
  selector: "album-statistics",
  standalone: true,
  imports: [CommonModule, RouterModule, TranslateModule],
  templateUrl: "./album-statistics.component.html",
  styleUrl: "./album-statistics.component.css",
})
export class AlbumStatisticsComponent implements OnInit {
  public dataItems: IAlbumstatistics[] = [];
  public filter = "";

  constructor(private albumService: AlbumService) {}

  ngOnInit(): void {
    this.loadStatistics();
  }

  public get filteredItems(): IAlbumstatistics[] {
    const term = this.filter.trim().toLowerCase();
    if (!term) {
      return this.dataItems.sort((a, b) =>
        (a.albumName ?? "").localeCompare(b.albumName ?? ""),
      );
    }
    return this.dataItems
      .filter((item) => item.albumName.toLowerCase().includes(term))
      .sort((a, b) => a.albumName.localeCompare(b.albumName));
  }

  public loadStatistics(): void {
    this.albumService.getStatistics().subscribe({
      next: (data) => {
        this.dataItems = data;
      },
    });
    
  }
}
