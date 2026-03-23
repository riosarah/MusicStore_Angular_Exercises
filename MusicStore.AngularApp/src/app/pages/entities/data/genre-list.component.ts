//@CustomCode
import { IdType, IdDefault } from "@app/models/i-key-model";
import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import { IQueryParams } from "@app/models/base/i-query-params";
import { IGenre } from "@app-models/entities/data/i-genre";
import { GenreBaseListComponent } from "@app/components/entities/data/genre-base-list.component";
import { GenreEditComponent } from "@app/components/entities/data/genre-edit.component";
import { GenreService } from "@app/services/http/entities/data/genre-service";
import { AuthService } from "@app/services/auth.service";
import { GenreAddComponent } from "@app/components/entities/data/genre-add/genre-add.component";
@Component({
  standalone: true,
  selector: "app-genre-list",
  imports: [CommonModule, FormsModule, TranslateModule, RouterModule],
  templateUrl: "./genre-list.component.html",
  styleUrl: "./genre-list.component.css",
})
export class GenreListComponent extends GenreBaseListComponent {
  public filter = "";
  constructor(
    protected override entityService: GenreService,
    private authService: AuthService,
  ) {
    super();
  }
  override ngOnInit(): void {
    super.ngOnInit();
    this.reloadData();
  }

  public get filteredItem(): IGenre[] {
    var term = this.filter.trim().toLowerCase();
    if (!term) {
      return this.dataItems.sort((a, b) => a.name.localeCompare(b.name));
    }
    return this.dataItems
      .filter((item) => item.name.toLowerCase().includes(term))
      .sort((a, b) => a.name.localeCompare(b.name));
  }
  override prepareQueryParams(queryParams: IQueryParams): void {
    super.prepareQueryParams(queryParams);
    queryParams.filter = "name.ToLower().Contains(@0)";
  }
  protected override getItemKey(item: IGenre): IdType {
    return item?.id || IdDefault;
  }
  override get pageTitle(): string {
    return "Genres";
  }
  override getEditComponent() {
    return GenreEditComponent;
  }

  protected override getAddComponent() {
    return GenreAddComponent;
  }
  override get canAdd(): boolean {
    return this._canAdd;
  }
}
