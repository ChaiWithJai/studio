import { PlaceHolderImages } from './placeholder-images';

export interface Patient {
  id: string;
  name: string;
  mrn: string;
  dob: string;
  gender: 'Male' | 'Female' | 'Other';
  lastEncounter: string;
  avatarUrl: string;
}

export interface Observation {
  id: string;
  patientName: string;
  patientId: string;
  type: 'Heart Rate' | 'HRV' | 'Sleep' | 'Blood Pressure' | 'Strain' | 'Recovery';
  value: string;
  unit: string;
  date: string;
  source: 'Whoop' | 'Clinical';
}

export interface Encounter {
  id: string;
  patientName: string;
  patientId: string;
  type: 'Annual Wellness Visit' | 'Follow-up' | 'Urgent Care' | 'Telehealth';
  date: string;
  practitioner: string;
  status: 'Completed' | 'In-progress' | 'Scheduled';
}

export interface AuditLog {
  id: string;
  user: string;
  action: string;
  resource: string;
  timestamp: string;
  details: string;
}

const patientAvatars = PlaceHolderImages.filter(img => img.id.startsWith('avatar'));

export const patients: Patient[] = [
  { id: '1', name: 'John Doe', mrn: 'MRN001', dob: '1985-01-15', gender: 'Male', lastEncounter: '2023-10-15', avatarUrl: patientAvatars[0].imageUrl },
  { id: '2', name: 'Jane Smith', mrn: 'MRN002', dob: '1990-05-20', gender: 'Female', lastEncounter: '2023-11-01', avatarUrl: patientAvatars[1].imageUrl },
  { id: '3', name: 'Sam Wilson', mrn: 'MRN003', dob: '1978-07-22', gender: 'Male', lastEncounter: '2023-09-30', avatarUrl: patientAvatars[2].imageUrl },
  { id: '4', name: 'Emily Brown', mrn: 'MRN004', dob: '1995-03-12', gender: 'Female', lastEncounter: '2023-10-28', avatarUrl: patientAvatars[3].imageUrl },
  { id: '5', name: 'Michael Johnson', mrn: 'MRN005', dob: '1982-12-01', gender: 'Male', lastEncounter: '2023-11-05', avatarUrl: patientAvatars[4].imageUrl },
  { id: '6', name: 'Jessica Williams', mrn: 'MRN006', dob: '2001-08-24', gender: 'Female', lastEncounter: '2023-11-10', avatarUrl: patientAvatars[5].imageUrl },
  { id: '7', name: 'David Jones', mrn: 'MRN007', dob: '1965-06-09', gender: 'Male', lastEncounter: '2023-08-19', avatarUrl: patientAvatars[6].imageUrl },
];

export const observations: Observation[] = [
  { id: 'obs1', patientName: 'Jane Smith', patientId: '2', type: 'Heart Rate', value: '65', unit: 'bpm', date: '2023-11-12 08:00', source: 'Whoop' },
  { id: 'obs2', patientName: 'Jane Smith', patientId: '2', type: 'HRV', value: '78', unit: 'ms', date: '2023-11-12 08:00', source: 'Whoop' },
  { id: 'obs3', patientName: 'John Doe', patientId: '1', type: 'Blood Pressure', value: '120/80', unit: 'mmHg', date: '2023-10-15 10:30', source: 'Clinical' },
  { id: 'obs4', patientName: 'Jane Smith', patientId: '2', type: 'Recovery', value: '89', unit: '%', date: '2023-11-12 08:00', source: 'Whoop' },
  { id: 'obs5', patientName: 'Michael Johnson', patientId: '5', type: 'Strain', value: '12.3', unit: '', date: '2023-11-11 14:00', source: 'Whoop' },
  { id: 'obs6', patientName: 'Emily Brown', patientId: '4', type: 'Sleep', value: '7.5', unit: 'hrs', date: '2023-11-12 06:00', source: 'Whoop' },
  { id: 'obs7', patientName: 'John Doe', patientId: '1', type: 'Heart Rate', value: '58', unit: 'bpm', date: '2023-11-11 09:00', source: 'Whoop' },
];

export const encounters: Encounter[] = [
  { id: 'enc1', patientName: 'John Doe', patientId: '1', type: 'Annual Wellness Visit', date: '2023-10-15', practitioner: 'Dr. Adams', status: 'Completed' },
  { id: 'enc2', patientName: 'Jane Smith', patientId: '2', type: 'Telehealth', date: '2023-11-01', practitioner: 'Dr. Bell', status: 'Completed' },
  { id: 'enc3', patientName: 'Sam Wilson', patientId: '3', type: 'Urgent Care', date: '2023-09-30', practitioner: 'Dr. Clark', status: 'Completed' },
  { id: 'enc4', patientName: 'Emily Brown', patientId: '4', type: 'Follow-up', date: '2023-10-28', practitioner: 'Dr. Adams', status: 'Completed' },
  { id: 'enc5', patientName: 'Michael Johnson', patientId: '5', type: 'Annual Wellness Visit', date: '2023-11-05', practitioner: 'Dr. Davis', status: 'Completed' },
  { id: 'enc6', patientName: 'Jessica Williams', patientId: '6', type: 'Telehealth', date: '2023-11-10', practitioner: 'Dr. Bell', status: 'In-progress' },
  { id: 'enc7', patientName: 'David Jones', patientId: '7', type: 'Follow-up', date: '2023-11-20', practitioner: 'Dr. Davis', status: 'Scheduled' },
];

export const auditLogs: AuditLog[] = [
  { id: 'log1', user: 'admin@sovereign.health', action: 'READ', resource: 'Patient/MRN002', timestamp: '2023-11-12 09:30:15', details: 'Viewed patient record for Jane Smith' },
  { id: 'log2', user: 'developer@sovereign.health', action: 'CREATE', resource: 'Observation/obs1', timestamp: '2023-11-12 08:05:00', details: 'Whoop sync created Heart Rate observation for patient 2' },
  { id: 'log3', user: 'admin@sovereign.health', action: 'EXPORT', resource: 'AuditLog', timestamp: '2023-11-11 15:00:00', details: 'Exported audit logs for compliance review' },
  { id: 'log4', user: 'compliance@sovereign.health', action: 'READ', resource: 'Consent/Patient/MRN001', timestamp: '2023-11-11 11:20:00', details: 'Reviewed consent for John Doe' },
  { id: 'log5', user: 'data-engineer@sovereign.health', action: 'DEIDENTIFY', resource: 'DataExport/batch-01', timestamp: '2023-11-10 17:45:00', details: 'De-identified data export for analytics' },
  { id: 'log6', user: 'admin@sovereign.health', action: 'UPDATE', resource: 'Patient/MRN004', timestamp: '2023-11-10 14:10:23', details: 'Updated contact information for Emily Brown' },
];
