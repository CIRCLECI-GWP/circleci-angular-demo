import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { User } from './user';
import { UserData } from '../user';

describe('User', () => {
  let service: User;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(User);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should retrieve the list of users', () => {
    const dummyUsers: UserData[] = [
      {
        id: 1,
        name: 'Oluyemi',
        email: 'yem@me.com',
        phone: '43434343',
        website: 'me.com',
        address: {
          street: 'sample street',
          suite: '29',
          city: 'Abuja',
          zipcode: '23401',
        },
      },
      {
        id: 2,
        name: 'Temi',
        email: 'tem@me.com',
        phone: '55242',
        website: 'tems.com',
        address: {
          street: 'Tems street',
          suite: '45',
          city: 'Lagos',
          zipcode: '23401',
        },
      },
    ];

    service.getUsers().subscribe((users) => {
      expect(users.length).toBe(2);
      expect(users).toEqual(dummyUsers);
    });

    const req = httpMock.expectOne('https://jsonplaceholder.typicode.com/users');
    expect(req.request.method).toBe('GET');
    req.flush(dummyUsers);
  });
});
