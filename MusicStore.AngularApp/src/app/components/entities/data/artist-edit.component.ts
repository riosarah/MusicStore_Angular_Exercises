//@CustomCode
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { ArtistBaseEditComponent }from '@app/components/entities/data/artist-base-edit.component';
@Component({
  standalone: true,
  selector:'app-artist-edit',
  imports: [ CommonModule, FormsModule, TranslateModule],
  templateUrl: './artist-edit.component.html',
  styleUrl: './artist-edit.component.css'
})
export class ArtistEditComponent extends ArtistBaseEditComponent {
}
