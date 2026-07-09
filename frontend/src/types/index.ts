export interface User {
  userId: number;
  username: string;
  fullName: string;
  role: 'APPLICANT' | 'REVIEWER' | 'APPROVER';
  token: string;
}

export type LicenseStatus = 'DRAFT' | 'SUBMITTED' | 'UNDER_REVIEW' | 'APPROVED' | 'REJECTED';
export type LicenseType = 'IMPORT' | 'EXPORT' | 'RETAIL' | 'WHOLESALE' | 'MANUFACTURING';

export interface License {
  id: number;
  applicantId: number;
  businessName: string;
  businessAddress: string;
  contactEmail: string;
  contactPhone: string;
  licenseType: LicenseType;
  status: LicenseStatus;
  documentNames: string[];
  reviewedBy: number | null;
  reviewerNotes: string | null;
  approvedBy: number | null;
  rejectionReason: string | null;
  certificateNumber: string | null;
  createdAt: string;
  updatedAt: string;
  submittedAt: string | null;
  reviewedAt: string | null;
  decidedAt: string | null;
}

export interface AuditLog {
  id: number;
  licenseId: number;
  action: string;
  performedBy: string;
  performedByUserId: number;
  details: string;
  previousStatus: string | null;
  newStatus: string;
  timestamp: string;
}

export interface DashboardStats {
  DRAFT: number;
  SUBMITTED: number;
  UNDER_REVIEW: number;
  APPROVED: number;
  REJECTED: number;
}

export interface AuthResponse {
  token: string;
  username: string;
  fullName: string;
  role: string;
  userId: number;
}

export interface CreateLicensePayload {
  businessName: string;
  businessAddress: string;
  contactEmail: string;
  contactPhone: string;
  licenseType: LicenseType;
  documentNames: string[];
}

export interface ProblemDetail {
  type: string;
  title: string;
  status: number;
  detail: string;
  fieldErrors?: Record<string, string>;
}
