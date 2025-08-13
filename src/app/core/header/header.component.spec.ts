import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { BehaviorSubject } from 'rxjs';

import { HeaderComponent } from './header.component';
import { CartService } from '../cart.service';

class CartStub {
  count$ = new BehaviorSubject<number>(0);
}

describe('HeaderComponent', () => {
  let fixture: ComponentFixture<HeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RouterTestingModule],
      declarations: [HeaderComponent],
      providers: [{ provide: CartService, useClass: CartStub }],
    }).compileComponents();
  });

  it('should display cart count from service', fakeAsync(() => {
    const cart = TestBed.inject(CartService) as unknown as CartStub;
    fixture = TestBed.createComponent(HeaderComponent);
    fixture.detectChanges();

    const badge: HTMLElement = fixture.nativeElement.querySelector('.badge');
    expect(badge.textContent!.trim()).toBe('0');

    cart.count$.next(3);
    fixture.detectChanges();
    tick(); // allow async pipe to render
    expect(badge.textContent!.trim()).toBe('3');
  }));
});
