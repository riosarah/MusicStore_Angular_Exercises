//@CustomCode
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { GenreBaseEditComponent }from '@app/components/entities/data/genre-base-edit.component';
@Component({
  standalone: true,
  selector:'app-genre-edit',
  imports: [ CommonModule, FormsModule, TranslateModule],
  templateUrl: './genre-edit.component.html',
  styleUrl: './genre-edit.component.css'
})
export class GenreEditComponent extends GenreBaseEditComponent {
}
