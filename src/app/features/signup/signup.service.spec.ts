import { TestBed } from '@angular/core/testing';
import { SignupService } from './signup.service';

describe('SignupService', () => {
  let service: SignupService;

  const payload = {
    firstName: 'Jane',
    lastName: 'Smith',
    email: 'jane@example.com',
  };

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SignupService);
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return a simulated successful signup response', () => {
    const next = vi.fn();

    service.signup(payload).subscribe(next);

    vi.advanceTimersByTime(600);

    expect(next).toHaveBeenCalledExactlyOnceWith({
      message: 'Signup successful',
    });
  });

  it('should simulate API response latency', () => {
    const next = vi.fn();

    service.signup(payload).subscribe(next);

    vi.advanceTimersByTime(599);
    expect(next).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1);
    expect(next).toHaveBeenCalledTimes(1);
  });
});
