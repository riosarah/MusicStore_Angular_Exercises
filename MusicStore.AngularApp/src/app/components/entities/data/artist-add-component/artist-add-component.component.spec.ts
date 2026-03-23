import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ArtistAddComponentComponent } from './artist-add-component.component';

describe('ArtistAddComponentComponent', () => {
  let component: ArtistAddComponentComponent;
  let fixture: ComponentFixture<ArtistAddComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ArtistAddComponentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ArtistAddComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
