import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BuscarExamenes } from './buscar-examenes';

describe('BuscarExamenes', () => {
  let component: BuscarExamenes;
  let fixture: ComponentFixture<BuscarExamenes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BuscarExamenes]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BuscarExamenes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
