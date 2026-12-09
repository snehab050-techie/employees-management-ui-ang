export class Department {
  departmentId: number;
  departmentName: string;
  location: string;
  employeeCount: number;

  constructor(
    departmentId: number,
    departmentName: string,
    location: string,
    employeeCount: number,
  ) {
    this.departmentId = departmentId;
    this.departmentName = departmentName;
    this.location = location;
    this.employeeCount = employeeCount;
  }
}

let dept1 = new Department(201, 'IT', 'Delhi', 80);
let dept2 = new Department(202, 'HR', 'Pune', 78);
