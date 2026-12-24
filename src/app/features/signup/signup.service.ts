import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SignupRequest, SignupResponse } from './signup.model';

@Injectable({
  providedIn: 'root',
})
export class SignupService {
  private readonly http = inject(HttpClient);

  private readonly endpoint = new URL('api/signup', document.baseURI).href;

  signup(payload: SignupRequest): Observable<SignupResponse> {
    return this.http.post<SignupResponse>(this.endpoint, payload);
  }
}
