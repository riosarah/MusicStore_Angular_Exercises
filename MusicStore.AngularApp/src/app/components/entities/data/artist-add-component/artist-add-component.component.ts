import { Component } from '@angular/core';
import { ArtistBaseEditComponent } from '../artist-base-edit.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-artist-add-component',
  standalone: true,
    imports: [ CommonModule, FormsModule, TranslateModule],  
  templateUrl: './artist-add-component.component.html',
  styleUrl: './artist-add-component.component.css'
})
export class ArtistAddComponentComponent extends ArtistBaseEditComponent{

}
