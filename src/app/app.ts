import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Employee } from './employee';
import { Department } from './Department';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('employees-management-ui-ang');

  // variables in TypeScript
  employeeName: string = 'John Doe';
  age: number = 54;
  isActive: boolean = true;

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
}
