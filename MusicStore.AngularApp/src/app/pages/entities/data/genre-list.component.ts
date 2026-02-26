//@CustomCode
import { IdType, IdDefault } from '@app/models/i-key-model';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { IQueryParams } from '@app/models/base/i-query-params';
import { IGenre } from '@app-models/entities/data/i-genre';
import { GenreBaseListComponent }from '@app/components/entities/data/genre-base-list.component';
import { GenreEditComponent }from '@app/components/entities/data/genre-edit.component';
@Component({
  standalone: true,
  selector:'app-genre-list',
  imports: [ CommonModule, FormsModule, TranslateModule, RouterModule ],
  templateUrl: './genre-list.component.html',
  styleUrl: './genre-list.component.css'
})
export class GenreListComponent extends GenreBaseListComponent {
  constructor()
  {
    super();
  }
  override ngOnInit(): void {
    super.ngOnInit();
    this.reloadData();
  }
  override prepareQueryParams(queryParams: IQueryParams): void {
    super.prepareQueryParams(queryParams);
    queryParams.filter = 'name.ToLower().Contains(@0)';
  }
  protected override getItemKey(item: IGenre): IdType {
    return item?.id || IdDefault;
  }
  override get pageTitle(): string {
    return 'Genres';
  }
  override getEditComponent() {
    return GenreEditComponent;
  }
}
