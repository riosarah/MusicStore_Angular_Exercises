//@CustomCode
import { IdType, IdDefault } from '@app/models/i-key-model';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { IQueryParams } from '@app/models/base/i-query-params';
import { IAlbum } from '@app-models/entities/app/i-album';
import { AlbumBaseListComponent }from '@app/components/entities/app/album-base-list.component';
import { AlbumEditComponent }from '@app/components/entities/app/album-edit.component';
@Component({
  standalone: true,
  selector:'app-album-list',
  imports: [ CommonModule, FormsModule, TranslateModule, RouterModule ],
  templateUrl: './album-list.component.html',
  styleUrl: './album-list.component.css'
})
export class AlbumListComponent extends AlbumBaseListComponent {

  public filter = "";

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
    queryParams.filter = 'title.ToLower().Contains(@0)';
  }
  protected override getItemKey(item: IAlbum): IdType {
    return item?.id || IdDefault;
  }
  override get pageTitle(): string {
    return 'Albums';
  }
  override getEditComponent() {
    return AlbumEditComponent;
  }

  public get filteredItems(): IAlbum[]{
    const term = this.filter.trim().toLowerCase();
    if (!term) {
      return this.dataItems.sort((a,b)=>(a.title??"").localeCompare(b.title??""))
    }
    return this.dataItems.filter((item) =>
      item.title.toLowerCase().includes(term))
    .sort((a,b)=>(a.title).localeCompare(b.title))
  }
}
