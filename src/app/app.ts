import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Employee } from './employee';
import { Department } from './Department';
import { Employees } from './models/employees';
import { Departments } from './models/Departments';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { EmployeeList } from './employees/employee-list/employee-list';

@Component({
  imports: [RouterLink, RouterOutlet, FormsModule, CommonModule, EmployeeList],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('employees-management-ui-ang');

  // variables in TypeScript
  employeeName: string = 'John Doe';
  age: number = 54;
  isActive: boolean = false;

  isEmployeeActive: boolean = true;

  //array - used to store multiple values
  employeeNames: string[] = ['John Doe', 'Jane Smith', 'Alice Johnson'];

  // any type - can hold any type of value
  employeeData: any = {
    employeeName: 'John Doe',
    age: 54,
    isActive: true,
  };

  // creating a new employee from Employee class
  employee1 = new Employee(101, 'John', 'john@gmail.com', 67000, 'IT');

  // creating a new dept object from Department class
  dept1 = new Department(305, 'Finance', 'Bangalore', 67);

  // creating emp object from Employees interface
  emp1: Employees = {
    id: 101,
    empName: 'Jhon',
    email: 'jhon@gmail.com',
    salary: 89000,
    department: 'IT',
  };

  // creating an array of employees using Employees interface
  empArr: Employees[] = [
    { id: 101, empName: 'Jhon', email: 'jhon@gmail.com', salary: 89000, department: 'IT' },
    { id: 102, empName: 'Mark', email: 'mark@gmail.com', salary: 89000, department: 'IT' },
    { id: 103, empName: 'Alis', email: 'alis@gmail.com', salary: 89000, department: 'IT' },
  ];

  //creating dept object using Departments interface
  deptObj1: Departments = {
    departmentId: 305,
    departmentName: 'IT',
    location: 'Kerala',
    employeeCount: 90,
    managerName: 'Alis',
  };

  deptObj2: Departments = {
    departmentId: 306,
    departmentName: 'HR',
    location: 'Pune',
    employeeCount: 45,
  };

  // creating an array of Departments object
  arrOfDeptObj: Departments[] = [
    {
      departmentId: 305,
      departmentName: 'IT',
      location: 'Kerala',
      employeeCount: 90,
      managerName: 'Alis',
    },
    {
      departmentId: 306,
      departmentName: 'HR',
      location: 'Pune',
      employeeCount: 45,
    },
  ];

  // can reuse created objects
  arrOfDeptObjsReuse: Departments[] = [this.deptObj1, this.deptObj2];

  // creating a method for event binding in Angular
  showMessage() {
    alert('You clicked button!');
  }

  // created below variable for ngClass - attribute directive test
  isEmpActive: boolean = false;
}
