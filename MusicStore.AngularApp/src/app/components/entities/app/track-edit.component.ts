//@CustomCode
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { TrackBaseEditComponent }from '@app/components/entities/app/track-base-edit.component';
@Component({
  standalone: true,
  selector:'app-track-edit',
  imports: [ CommonModule, FormsModule, TranslateModule],
  templateUrl: './track-edit.component.html',
  styleUrl: './track-edit.component.css'
})
export class TrackEditComponent extends TrackBaseEditComponent {
}
