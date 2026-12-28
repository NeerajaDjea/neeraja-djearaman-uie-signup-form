import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { SignupRequest, SignupResponse } from './signup.model';

@Injectable({
  providedIn: 'root',
})
export class SignupService {
  signup(_payload: SignupRequest): Observable<SignupResponse> {
    return of({ message: 'Signup successful' }).pipe(delay(600));
  }
}
