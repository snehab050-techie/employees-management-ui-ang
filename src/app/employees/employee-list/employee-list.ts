import { Component, inject, OnInit } from '@angular/core';
import { EmployeeService } from '../../services/employee-service';
import { Employees } from '../../models/employees';
import { ReactiveFormsModule } from '@angular/forms';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-employee-list',
  styleUrl: './employee-list.css',
  templateUrl: './employee-list.html',
})
export class EmployeeList implements OnInit {
  private empService = inject(EmployeeService);
  // employyesArr: Employees[] = this.empService.getEmployees();

  employees: Employees[] = [];

  ngOnInit(): void {
    this.empService.getEmployees().subscribe({
      next: (data) => {
        this.employees = data;
      },
      error: (err) => {
        console.error('Error fetching employees', err);
      },
    });
  }

  // creating a Reactive Form- to add an employee
  employeeForm = new FormGroup({
    empName: new FormControl('', Validators.required),

    email: new FormControl('', [Validators.required, Validators.email]),

    salary: new FormControl(0, [Validators.required, Validators.min(1)]),
  });

  // this method will be called when user submits the form
  onSubmit() {
    if (this.employeeForm.invalid) {
      console.log(this.employeeForm.value);
    }
  }
}
