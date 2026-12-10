import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TarjetaDeporte } from './tarjeta-deporte';

describe('TarjetaDeporte', () => {
  let component: TarjetaDeporte;
  let fixture: ComponentFixture<TarjetaDeporte>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TarjetaDeporte],
    }).compileComponents();

    fixture = TestBed.createComponent(TarjetaDeporte);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
