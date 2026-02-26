//@CustomCode
import { IdType, IdDefault } from '@app/models/i-key-model';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { IQueryParams } from '@app/models/base/i-query-params';
import { IArtist } from '@app-models/entities/data/i-artist';
import { ArtistBaseListComponent }from '@app/components/entities/data/artist-base-list.component';
import { ArtistEditComponent }from '@app/components/entities/data/artist-edit.component';
@Component({
  standalone: true,
  selector:'app-artist-list',
  imports: [ CommonModule, FormsModule, TranslateModule, RouterModule ],
  templateUrl: './artist-list.component.html',
  styleUrl: './artist-list.component.css'
})
export class ArtistListComponent extends ArtistBaseListComponent {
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
  protected override getItemKey(item: IArtist): IdType {
    return item?.id || IdDefault;
  }
  override get pageTitle(): string {
    return 'Artists';
  }
  override getEditComponent() {
    return ArtistEditComponent;
  }
}
