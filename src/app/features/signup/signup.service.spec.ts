import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { SignupService } from './signup.service';

describe('SignupService', () => {
  let service: SignupService;
  let httpTesting: HttpTestingController;

  const payload = {
    firstName: 'Jane',
    lastName: 'Smith',
    email: 'jane@example.com',
  };

  const endpoint = new URL('api/signup', document.baseURI).href;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });

    service = TestBed.inject(SignupService);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTesting.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should submit signup details using POST', () => {
    const response = {
      message: 'Signup successful',
    };

    const next = vi.fn();

    service.signup(payload).subscribe(next);

    const req = httpTesting.expectOne(endpoint);

    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(payload);

    req.flush(response);

    expect(next).toHaveBeenCalledExactlyOnceWith(response);
  });

  it('should propagate an HTTP error when signup fails', () => {
    const next = vi.fn();
    const error = vi.fn();

    service.signup(payload).subscribe({ next, error });

    const req = httpTesting.expectOne(endpoint);

    req.flush(
      { message: 'Service unavailable' },
      {
        status: 503,
        statusText: 'Service Unavailable',
      },
    );

    expect(next).not.toHaveBeenCalled();
    expect(error).toHaveBeenCalledTimes(1);
    expect(error).toHaveBeenCalledWith(
      expect.objectContaining({
        status: 503,
        error: { message: 'Service unavailable' },
      }),
    );
  });
});
