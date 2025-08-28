import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServicewComponent } from './servicew.component';

describe('ServicewComponent', () => {
  let component: ServicewComponent;
  let fixture: ComponentFixture<ServicewComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ServicewComponent]
    });
    fixture = TestBed.createComponent(ServicewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
