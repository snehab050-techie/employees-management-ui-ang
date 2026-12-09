import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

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
}
