import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Signup } from './signup';
import { SignupService } from './signup.service';
import { of, throwError } from 'rxjs';
describe('Signup', () => {
  let component: Signup;
  let fixture: ComponentFixture<Signup>;

  const signupServiceMock = {
    signup: vi.fn(),
  };

  beforeEach(async () => {
    signupServiceMock.signup.mockReset();

    await TestBed.configureTestingModule({
      imports: [Signup],
      providers: [{ provide: SignupService, useValue: signupServiceMock }],
    }).compileComponents();

    fixture = TestBed.createComponent(Signup);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  function enterValue(autocomplete: string, value: string): void {
    const input: HTMLInputElement = fixture.nativeElement.querySelector(
      `input[autocomplete="${autocomplete}"]`,
    );

    input.value = value;
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
  }

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should enable submission only when the form is valid', () => {
    const button: HTMLButtonElement = fixture.nativeElement.querySelector('button[type="submit"]');

    expect(button.disabled).toBe(true);

    enterValue('given-name', 'Jane');
    enterValue('family-name', 'Smith');
    enterValue('email', 'invalid-email');

    expect(button.disabled).toBe(true);

    enterValue('email', 'jane@example.com');

    expect(button.disabled).toBe(false);

    enterValue('given-name', '   ');

    expect(button.disabled).toBe(true);
  });

  it('should submit valid details and display confirmation', () => {
    signupServiceMock.signup.mockReturnValue(of({ message: 'Signup successful' }));

    enterValue('given-name', 'Jane');
    enterValue('family-name', 'Smith');
    enterValue('email', 'jane@example.com');

    const button: HTMLButtonElement = fixture.nativeElement.querySelector('button[type="submit"]');

    button.click();
    fixture.detectChanges();

    expect(signupServiceMock.signup).toHaveBeenCalledExactlyOnceWith({
      firstName: 'Jane',
      lastName: 'Smith',
      email: 'jane@example.com',
    });

    expect(fixture.nativeElement.textContent).toContain(
      'Your signup has been completed successfully.',
    );
  });

  it('should preserve form details and allow retry when signup fails', () => {
    signupServiceMock.signup.mockReturnValue(throwError(() => new Error('Service unavailable')));

    enterValue('given-name', 'Jane');
    enterValue('family-name', 'Smith');
    enterValue('email', 'jane@example.com');

    const button: HTMLButtonElement = fixture.nativeElement.querySelector('button[type="submit"]');

    button.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain(
      "We couldn't complete your signup. Please try again.",
    );

    expect(fixture.nativeElement.querySelector('input[autocomplete="given-name"]').value).toBe(
      'Jane',
    );

    expect(fixture.nativeElement.querySelector('input[autocomplete="family-name"]').value).toBe(
      'Smith',
    );

    expect(fixture.nativeElement.querySelector('input[autocomplete="email"]').value).toBe(
      'jane@example.com',
    );

    expect(button.disabled).toBe(false);
  });
});
