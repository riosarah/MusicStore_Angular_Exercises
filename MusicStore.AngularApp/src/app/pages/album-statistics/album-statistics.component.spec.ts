import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlbumStatisticsComponent } from './album-statistics.component';

describe('AlbumStatisticsComponent', () => {
  let component: AlbumStatisticsComponent;
  let fixture: ComponentFixture<AlbumStatisticsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AlbumStatisticsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AlbumStatisticsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
