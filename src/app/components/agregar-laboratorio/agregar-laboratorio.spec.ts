import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AgregarLaboratorio } from './agregar-laboratorio';

describe('AgregarLaboratorio', () => {
  let component: AgregarLaboratorio;
  let fixture: ComponentFixture<AgregarLaboratorio>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AgregarLaboratorio]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AgregarLaboratorio);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
