//@CustomCode
import { IdType, IdDefault } from "@app/models/i-key-model";
import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import { IQueryParams } from "@app/models/base/i-query-params";
import { ITrack } from "@app-models/entities/app/i-track";
import { TrackBaseListComponent } from "@app/components/entities/app/track-base-list.component";
import { TrackEditComponent } from "@app/components/entities/app/track-edit.component";
@Component({
  standalone: true,
  selector: "app-track-list",
  imports: [CommonModule, FormsModule, TranslateModule, RouterModule],
  templateUrl: "./track-list.component.html",
  styleUrl: "./track-list.component.css",
})
export class TrackListComponent extends TrackBaseListComponent {
  public filter = "";

  constructor() {
    super();
  }
  override ngOnInit(): void {
    super.ngOnInit();
    this.reloadData();
  }
  override prepareQueryParams(queryParams: IQueryParams): void {
    super.prepareQueryParams(queryParams);
    queryParams.filter =
      "title.ToLower().Contains(@0) OR composer.ToLower().Contains(@0)";
  }
  protected override getItemKey(item: ITrack): IdType {
    return item?.id || IdDefault;
  }
  override get pageTitle(): string {
    return "Tracks";
  }
  override getEditComponent() {
    return TrackEditComponent;
  }

  public get filteredItems(): ITrack[] {
    const term = this.filter.trim().toLowerCase();
    if (!term) {
      return this.dataItems.sort((a, b) =>
        (a.title ?? "").localeCompare(b.title ?? "")
      );
    }

    return this.dataItems
      .filter((item) => item.title.toLowerCase().includes(term))
      .sort((a, b) => (a.title ?? "").localeCompare(b.title ?? ""));
  }
}
