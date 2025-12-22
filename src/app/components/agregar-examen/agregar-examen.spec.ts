import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AgregarExamen } from './agregar-examen';

describe('AgregarExamen', () => {
  let component: AgregarExamen;
  let fixture: ComponentFixture<AgregarExamen>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AgregarExamen]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AgregarExamen);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
