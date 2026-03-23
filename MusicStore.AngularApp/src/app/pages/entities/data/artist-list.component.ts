//@CustomCode
import { IdType, IdDefault } from "@app/models/i-key-model";
import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import { IQueryParams } from "@app/models/base/i-query-params";
import { IArtist } from "@app-models/entities/data/i-artist";
import { ArtistBaseListComponent } from "@app/components/entities/data/artist-base-list.component";
import { ArtistEditComponent } from "@app/components/entities/data/artist-edit.component";
import { ArtistService } from "@app/services/http/entities/data/artist-service";
import { AuthService } from "../../../services/auth.service";
import { ArtistAddComponentComponent } from "@app/components/entities/data/artist-add-component/artist-add-component.component";
@Component({
  standalone: true,
  selector: "app-artist-list",
  imports: [CommonModule, FormsModule, TranslateModule, RouterModule],
  templateUrl: "./artist-list.component.html",
  styleUrl: "./artist-list.component.css",
})
export class ArtistListComponent extends ArtistBaseListComponent {
  public filter = "";

  constructor(
    protected override entityService: ArtistService,
    protected AuthService: AuthService,
  ) {
    super();
  }
  override ngOnInit(): void {
    super.ngOnInit();
    this.reloadData();
  }
  override prepareQueryParams(queryParams: IQueryParams): void {
    super.prepareQueryParams(queryParams);
    queryParams.filter = "name.ToLower().Contains(@0)";
  }

  public get filteredItems(): IArtist[] {
    var term = this.filter.trim().toLowerCase();
    if (!term) {
      return this.dataItems.sort((a, b) => a.name.localeCompare(b.name));
    }
    return this.dataItems
      .filter((item) => item.name.toLowerCase().includes(term))
      .sort((a, b) => a.name.localeCompare(b.name));
  }
  protected override getItemKey(item: IArtist): IdType {
    return item?.id || IdDefault;
  }
  override get pageTitle(): string {
    return "Artists";
  }
  override getEditComponent() {
    return ArtistEditComponent;
  }
  override getAddComponent() {
    return ArtistAddComponentComponent;
  }
}
