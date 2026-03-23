import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { GenreBaseEditComponent } from '../genre-base-edit.component';

@Component({
  selector: 'app-genre-add',
  standalone: true,
    imports: [ CommonModule, FormsModule, TranslateModule],  
  templateUrl: './genre-add.component.html',
  styleUrl: './genre-add.component.css'
})
export class GenreAddComponent extends GenreBaseEditComponent{



}
