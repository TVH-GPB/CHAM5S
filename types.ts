
export enum Department {
  HR = "Human Resources",
  ENGINEERING = "Engineering",
  SALES = "Sales",
  MARKETING = "Marketing",
  DESIGN = "Design"
}

export enum WorkStatus {
  ACTIVE = "Active",
  ON_LEAVE = "On Leave",
  TERMINATED = "Terminated",
}

export interface Employee {
  id: string;
  name: string;
  employeeId: string;
  email: string;
  phone: string;
  department: Department;
  position: string;
  hireDate: string;
  status: WorkStatus;
  avatar: string;
  address: string;
  dateOfBirth: string;
  gender: 'Male' | 'Female' | 'Other';
}

export type NavItem = 'Dashboard' | 'Employees' | 'Documents' | 'Reports';
