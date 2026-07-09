import api from './axios';
import type { License, AuditLog, DashboardStats, CreateLicensePayload } from '../types';

export const licensesApi = {
  // Commands
  createDraft: (data: CreateLicensePayload) =>
    api.post<License>('/licenses', data),

  updateDraft: (id: number, data: CreateLicensePayload) =>
    api.put<License>(`/licenses/${id}`, data),

  submit: (id: number) =>
    api.post<License>(`/licenses/${id}/submit`),

  startReview: (id: number) =>
    api.post<License>(`/licenses/${id}/review`),

  approve: (id: number, notes?: string) =>
    api.post<License>(`/licenses/${id}/approve`, { notes }),

  reject: (id: number, reason: string) =>
    api.post<License>(`/licenses/${id}/reject`, { reason }),

  // Queries
  getMyApplications: () =>
    api.get<License[]>('/licenses/my-applications'),

  getPendingReview: () =>
    api.get<License[]>('/licenses/pending-review'),

  getPendingApproval: () =>
    api.get<License[]>('/licenses/pending-approval'),

  getById: (id: number) =>
    api.get<License>(`/licenses/${id}`),

  getAuditLog: (id: number) =>
    api.get<AuditLog[]>(`/licenses/${id}/audit-log`),

  getStats: () =>
    api.get<DashboardStats>('/licenses/stats'),

  getAll: () =>
    api.get<License[]>('/licenses/all'),
};
