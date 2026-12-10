import { Component, inject } from '@angular/core';
import { EmployeeService } from '../../services/employee-service';
import { Employees } from '../../models/employees';

@Component({
  imports: [],
  selector: 'app-employee-list',
  styleUrl: './employee-list.css',
  templateUrl: './employee-list.html',
})
export class EmployeeList {
  private empService = inject(EmployeeService);
  employyesArr: Employees[] = this.empService.getEmployees();
}
