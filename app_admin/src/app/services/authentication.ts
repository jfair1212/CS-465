import { Inject, Injectable } from '@angular/core';
import { BROWSER_STORAGE } from '../storage';
import { User } from '../models/user';
import { AuthResponse } from '../models/auth-response';
import { TripData } from '../services/trip-data';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})



export class Authentication {
  // Setup our storage and service access
constructor(
 @Inject(BROWSER_STORAGE) private storage: Storage,
 private tripDataService: TripData
) { }

// Variable to handle Authentication Responses
authResp: AuthResponse = new AuthResponse();



// Retrieve the JWT token from the storage provider.
// NOTE: The token is stored under the key 'travlr-token'.
public getToken(): string {
  // Attempt to read the token from storage
  const out = this.storage.getItem('travlr-token');

  // Always return a string, even when no token exists
  if (!out) {
    return '';
  }

  return out;
  }

  // Save our token to our Storage provider.
// NOTE: For this application we have decided that we will name
// the key for our token 'travlr-token'
public saveToken(token: string): void {
  this.storage.setItem('travlr-token', token);
}
// Logout of our application and remove the JWT from Storage
public logout(): void {
  this.storage.removeItem('travlr-token');
}

// Check whether the user is logged in and whether the token
// is still valid (i.e., not expired).
public isLoggedIn(): boolean {
  const token: string = this.getToken();

  if (!token) {
    return false;
  }

  const payload = JSON.parse(atob(token.split('.')[1]));
  return payload.exp > (Date.now() / 1000);
}


// Retrieve the current user's information.
// This should only be called after confirming isLoggedIn() is true.
public getCurrentUser(): User {
  const token: string = this.getToken();
  const { email, name } = JSON.parse(atob(token.split('.')[1]));

  return { email, name } as User;
}

// Login method that calls tripDataService.login().
// Because that method returns an Observable, we subscribe to it
// and process the values only when the Observable emits.
public login(user: User, passwd: string): void {
  this.tripDataService.login(user, passwd)
    .subscribe({
      next: (value: any) => {
        if (value) {
          console.log(value); // optional debugging
          this.authResp = value;
          this.saveToken(this.authResp.token);
        }
      },
      error: (error: any) => {
        console.log('Error: ' + error);
      }
    });
}


// Register method that calls tripDataService.register().
// Nearly identical to login(), because the API logs a user in
// immediately upon successful registration.
public register(user: User, passwd: string): void {
  this.tripDataService.register(user, passwd)
    .subscribe({
      next: (value: any) => {
        if (value) {
          console.log(value); // optional debugging
          this.authResp = value;
          this.saveToken(this.authResp.token);
        }
      },
      error: (error: any) => {
        console.log('Error: ' + error);
      }
    });
}

}


