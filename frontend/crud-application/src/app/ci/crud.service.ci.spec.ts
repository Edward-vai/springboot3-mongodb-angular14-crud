import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { CrudService } from '../service/crud.service';

describe('CrudService', () => {
  let service: CrudService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [HttpClientTestingModule] });
    service = TestBed.inject(CrudService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('GetUsers should call GET /users', () => {
    service.GetUsers().subscribe((res) => expect(res).toEqual([]));
    const req = http.expectOne(`${service.REST_API}/users`);
    expect(req.request.method).toBe('GET');
    req.flush([]);
  });

  it('AddUser should call POST /users', () => {
    const user = { firstName: 'a', lastName: 'b', emailId: 'c' } as any;
    service.AddUser(user).subscribe();
    const req = http.expectOne(`${service.REST_API}/users`);
    expect(req.request.method).toBe('POST');
    req.flush(user);
  });

  it('deleteUser should call DELETE /users/:id', () => {
    service.deleteUser('1').subscribe();
    const req = http.expectOne(`${service.REST_API}/users/1`);
    expect(req.request.method).toBe('DELETE');
    req.flush({ deleted: true });
  });
});
