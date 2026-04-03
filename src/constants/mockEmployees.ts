/**
 * Mock Employee Data Storage
 * In production, this would be fetched from backend API
 */

export interface EmployeeData {
  employeeID: string;
  fullName: string;
  email: string;
  phone: string;
  role: string;
  specialization: string;
  experience: string;
  tempPassword: string;
  status: "Active" | "Inactive";
  assignedPartner: string;
  serviceType: string;
  dateCreated: string;
  lastLogin?: string;
}

// Mock employee database - In production, this would be in a database
export const MOCK_EMPLOYEES: Record<string, EmployeeData> = {
  // CareNest Employees
  "PL2026EMP00001": {
    employeeID: "PL2026EMP00001",
    fullName: "Dr. Priya Sharma",
    email: "priya.sharma@carenest.com",
    phone: "+91 9876543210",
    role: "Nurse",
    specialization: "Geriatric Care",
    experience: "8",
    tempPassword: "SecurePass123@",
    status: "Active",
    assignedPartner: "CareNest - Home Nursing",
    serviceType: "CareNest",
    dateCreated: "2026-01-15",
    lastLogin: "2026-03-13"
  },
  "PL2026EMP00002": {
    employeeID: "PL2026EMP00002",
    fullName: "Ravi Kumar",
    email: "ravi.kumar@carenest.com",
    phone: "+91 9876543211",
    role: "Therapist",
    specialization: "Physical Therapy",
    experience: "6",
    tempPassword: "TempPass456#",
    status: "Active",
    assignedPartner: "CareNest - Home Nursing",
    serviceType: "CareNest",
    dateCreated: "2026-02-01",
    lastLogin: "2026-03-12"
  },
  // NutriScan Employees
  "PL2026EMP00003": {
    employeeID: "PL2026EMP00003",
    fullName: "Dr. Anita Mehta",
    email: "anita.mehta@nutriscan.com",
    phone: "+91 9876543210",
    role: "Specialist",
    specialization: "Diagnostics",
    experience: "10",
    tempPassword: "NutriPass@123",
    status: "Active",
    assignedPartner: "NutriScan - Health Checkups",
    serviceType: "NutriScan",
    dateCreated: "2026-02-05",
    lastLogin: "2026-03-16"
  },
  "PL2026EMP00004": {
    employeeID: "PL2026EMP00004",
    fullName: "Suresh Patel",
    email: "suresh.patel@nutriscan.com",
    phone: "+91 9876543211",
    role: "Technician",
    specialization: "Lab Tests",
    experience: "5",
    tempPassword: "LabTest@456",
    status: "Active",
    assignedPartner: "NutriScan - Health Checkups",
    serviceType: "NutriScan",
    dateCreated: "2026-02-10",
    lastLogin: "2026-03-11"
  },
  // MealAura Employees
  "PL2026EMP00005": {
    employeeID: "PL2026EMP00005",
    fullName: "Chef Meena Singh",
    email: "meena.singh@mealaura.com",
    phone: "+91 9876543210",
    role: "Dietitian",
    specialization: "Senior Nutrition",
    experience: "7",
    tempPassword: "Meal#2026",
    status: "Active",
    assignedPartner: "MealAura - Meal Planning",
    serviceType: "MealAura",
    dateCreated: "2026-01-25",
    lastLogin: "2026-03-09"
  },
  "PL2026EMP00006": {
    employeeID: "PL2026EMP00006",
    fullName: "Rajiv Das",
    email: "rajiv.das@mealaura.com",
    phone: "+91 9876543211",
    role: "Nutritionist",
    specialization: "Diabetic Diets",
    experience: "4",
    tempPassword: "Diet@789",
    status: "Active",
    assignedPartner: "MealAura - Meal Planning",
    serviceType: "MealAura",
    dateCreated: "2026-02-20",
    lastLogin: "2026-03-10"
  },
  // RejuvaFit Employees
  "PL2026EMP00007": {
    employeeID: "PL2026EMP00007",
    fullName: "Yoga Master Anjali",
    email: "anjali@rejuvafit.com",
    phone: "+91 9876543210",
    role: "Trainer",
    specialization: "Yoga Therapy",
    experience: "12",
    tempPassword: "Yoga@2026",
    status: "Active",
    assignedPartner: "RejuvaFit - Fitness",
    serviceType: "RejuvaFit",
    dateCreated: "2026-02-01",
    lastLogin: "2026-03-12"
  },
  "PL2026EMP00008": {
    employeeID: "PL2026EMP00008",
    fullName: "Fitness Coach Rahul",
    email: "rahul@rejuvafit.com",
    phone: "+91 9876543211",
    role: "Trainer",
    specialization: "Senior Fitness",
    experience: "6",
    tempPassword: "Fit@456",
    status: "Active",
    assignedPartner: "RejuvaFit - Fitness",
    serviceType: "RejuvaFit",
    dateCreated: "2026-02-10",
    lastLogin: "2026-03-11"
  },
  // BlissTouch Employees
  "PL2026EMP00009": {
    employeeID: "PL2026EMP00009",
    fullName: "Stylist Kavita",
    email: "kavita@blisstouch.com",
    phone: "+91 9876543210",
    role: "Specialist",
    specialization: "Hair & Beauty",
    experience: "9",
    tempPassword: "Beauty@123",
    status: "Active",
    assignedPartner: "BlissTouch - Grooming",
    serviceType: "BlissTouch",
    dateCreated: "2026-01-20",
    lastLogin: "2026-03-13"
  },
  "PL2026EMP00010": {
    employeeID: "PL2026EMP00010",
    fullName: "Therapist Mohan",
    email: "mohan@blisstouch.com",
    phone: "+91 9876543211",
    role: "Therapist",
    specialization: "Spa Therapy",
    experience: "7",
    tempPassword: "Spa@789",
    status: "Active",
    assignedPartner: "BlissTouch - Grooming",
    serviceType: "BlissTouch",
    dateCreated: "2026-02-15",
    lastLogin: "2026-03-14"
  }
};

/**
 * Get employee data by Employee ID
 * @param employeeID - The employee ID (e.g., PL2026EMP00001)
 * @returns EmployeeData or null if not found
 */
export function getEmployeeByID(employeeID: string): EmployeeData | null {
  const normalizedID = employeeID.toUpperCase().trim();
  return MOCK_EMPLOYEES[normalizedID] || null;
}

/**
 * Validate employee credentials
 * @param employeeID - The employee ID
 * @param password - The password to validate
 * @returns boolean indicating if credentials are valid
 */
export function validateEmployeeCredentials(employeeID: string, password: string): boolean {
  const employee = getEmployeeByID(employeeID);
  if (!employee) return false;
  
  // In production, passwords would be hashed
  return employee.tempPassword === password;
}

/**
 * Update employee last login timestamp
 * @param employeeID - The employee ID
 */
export function updateEmployeeLastLogin(employeeID: string): void {
  const normalizedID = employeeID.toUpperCase().trim();
  if (MOCK_EMPLOYEES[normalizedID]) {
    MOCK_EMPLOYEES[normalizedID].lastLogin = new Date().toISOString().split('T')[0];
  }
}