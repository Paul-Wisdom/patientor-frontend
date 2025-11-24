export interface Diagnosis {
  code: string;
  name: string;
  latin?: string;
}

export enum Gender {
  Male = "Male",
  Female = "Female",
  Other = "Other"
}


interface BaseEntry{
    id: string
    date: string
    specialist: string
    description: string
    diagnosisCodes?: Array<Diagnosis['code']>
}
export interface OccupationalHealthcareEntry extends BaseEntry{
    type: 'OccupationalHealthcare'
    employerName: string
    sickLeave?: {startDate: string, endDate: string}
}
export interface HospitalEntry extends BaseEntry{
    type: 'Hospital',
    discharge: {date: string, criteria: string}
}
export interface HealthCheckEntry extends BaseEntry{
    type: 'HealthCheck',
    healthCheckRating: HealthCheckRating
}

export enum HealthCheckRating{
    "Healthy" = 0,
    'LowRisk' = 1,
    'HigRisk' = 2,
    'CriticalRisk' = 3
}
export type Entry = OccupationalHealthcareEntry | HospitalEntry | HealthCheckEntry;
type UnionOmit<T, K extends string | number | symbol> = T extends unknown ? Omit<T, K>: never;
export type NewEntry = UnionOmit<Entry, 'id'>;
export type NewOccupationalHealthcare = Omit<OccupationalHealthcareEntry, "id">;
export type NewHospitalEntry = Omit<HospitalEntry, "id">;
export type NewHealthCheckEntry = Omit<HealthCheckEntry, "id">;
export type Patient = {
    id: string
    name: string
    dateOfBirth: string
    ssn: string
    gender: Gender
    occupation: string
    entries: Entry[]
};

export type PatientFormValues = Omit<Patient, "id" | "entries">;