export interface Driver {
  id: string;
  driverID: string;
  name: string;
  licenseNumber: string;
  phoneNumber: string;
  email: string;
  status: DriverStatus;
  assignedVehicleID?: string | null;
  dateOfBirth?: string | Date | null;
  hireDate: string | Date;
  createdAt: string | Date;
  updatedAt: string | Date;
}

export type DriverStatus = 'Active' | 'Inactive' | 'OnLeave';

export interface CreateDriverRequest {
  name: string;
  licenseNumber: string;
  phoneNumber: string;
  email: string;
  status: string;
  dateOfBirth?: string | Date;
  hireDate?: string | Date;
}

export interface UpdateDriverRequest {
  name?: string;
  licenseNumber?: string;
  phoneNumber?: string;
  email?: string;
  status?: string;
  dateOfBirth?: string | Date;
}

export interface AssignVehicleRequest {
  vehicleID: string;
}
