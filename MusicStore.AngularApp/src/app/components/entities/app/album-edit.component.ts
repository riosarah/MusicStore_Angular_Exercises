//@CustomCode
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { AlbumBaseEditComponent }from '@app/components/entities/app/album-base-edit.component';
@Component({
  standalone: true,
  selector:'app-album-edit',
  imports: [ CommonModule, FormsModule, TranslateModule],
  templateUrl: './album-edit.component.html',
  styleUrl: './album-edit.component.css'
})
export class AlbumEditComponent extends AlbumBaseEditComponent {
}
