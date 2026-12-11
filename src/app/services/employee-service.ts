import { inject, Service } from '@angular/core';
import { Employees } from '../models/employees';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Service()
export class EmployeeService {
  //inject HttpClient
  private http = inject(HttpClient);

  // Adding the API URL
  private apiUrl = 'http://localhost:8080/api/employees';
  getEmployees(): Observable<Employees[]> {
    return this.http.get<Employees[]>(this.apiUrl);
  }
  // mock data
  private employees: Employees[] = [
    { id: 101, empName: 'John', email: 'john@gmail.com', salary: 89000, department: 'IT' },
    {
      id: 102,
      empName: 'Mark',
      email: 'mark@gmail.com',
      salary: 75000,
      department: 'HR',
    },
    {
      id: 103,
      empName: 'Alice',
      email: 'alice@gmail.com',
      salary: 65000,
      department: 'Finance',
    },
  ];

  // getEmployees(): Employees[] {
  //   return this.employees;
  // }
}
