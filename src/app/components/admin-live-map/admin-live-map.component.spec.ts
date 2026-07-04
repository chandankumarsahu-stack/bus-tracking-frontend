import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminLiveMapComponent } from './admin-live-map.component';

describe('AdminLiveMapComponent', () => {
  let component: AdminLiveMapComponent;
  let fixture: ComponentFixture<AdminLiveMapComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminLiveMapComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AdminLiveMapComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
