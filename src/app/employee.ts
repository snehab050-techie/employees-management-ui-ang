export class Employee {
  id: number;
  empName: string;
  email: string;
  salary: number;
  department: string;

  constructor(id: number, empName: string, email: string, salary: number, department: string) {
    this.id = id;
    this.empName = empName;
    this.email = email;
    this.salary = salary;
    this.department = department;
  }
}
