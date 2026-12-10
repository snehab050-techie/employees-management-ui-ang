import { Service } from '@angular/core';
import { Employees } from '../models/employees';

@Service()
export class EmployeeService {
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

  getEmployees(): Employees[] {
    return this.employees;
  }
}
