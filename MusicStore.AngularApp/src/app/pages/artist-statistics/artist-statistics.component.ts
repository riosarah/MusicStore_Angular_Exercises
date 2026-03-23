import { CommonModule } from "@angular/common";
import { Component, OnInit } from "@angular/core";
import { RouterModule } from "@angular/router";
import { ArtistService } from "@app/services/http/entities/data/artist-service";
import { IArtistStatistics } from "@app-models/data/i-artist-statistics";
import { TranslateModule } from "@ngx-translate/core";

@Component({
  selector: "app-artist-statistics",
  imports: [CommonModule, RouterModule, TranslateModule],
  standalone: true,
  templateUrl: "./artist-statistics.component.html",
  styleUrl: "./artist-statistics.component.css",
})
export class ArtistStatisticsComponent implements OnInit {
  public dataItems: IArtistStatistics[] = [];
  public filter = "";


  constructor(private artistService: ArtistService) { }

  public ngOnInit(): void {
    this.loadStatistics();
  }

  public get filteredItems(): IArtistStatistics[] {
    const term = this.filter.trim().toLowerCase();
    if (!term) {
      return this.dataItems;
    }
    return this.dataItems.filter(item => item.artistName.toLowerCase().includes(term))
  }

  public loadStatistics(): void {
    this.artistService.getStatistics().subscribe({
      next: (data) => {
        this.dataItems = data;
      }
    });

  }
}
