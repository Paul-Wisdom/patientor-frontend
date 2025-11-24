import { Button } from "@mui/material";
import { useState } from "react";
import { Diagnosis, NewHealthCheckEntry, NewHospitalEntry, NewOccupationalHealthcare, Patient } from "../../types";

import patientService from '../../services/patients';
import axios from "axios";

const NewEntryForm = ({ diagnoses, patientId, setPatients, patients }: { patients: Patient[], diagnoses: Diagnosis[], patientId: string, setPatients: React.Dispatch<React.SetStateAction<Patient[]>> }) => {
    const [addButtonClicked, setAddButtonClicked] = useState<boolean>(false);
    const [entryType, setEntryType] = useState<string>('');
    const [error, setError] = useState<string | null>(null);

    if (!addButtonClicked) return (<Button variant='contained' onClick={() => setAddButtonClicked(true)}>Add Entry</Button>);
    return (<div>
        <div>entry type:
            Occupational Health Care<input name="entry" type="radio" onClick={() => setEntryType('occupational')} />
            Health Check<input name="entry" type="radio" onClick={() => setEntryType('healthCheck')} />
            Hospital<input name="entry" type="radio" onClick={() => setEntryType('hospital')} />
        </div>
        {error ? <div>{error}</div> : <></>}
        {entryType === 'occupational' && <OccupationalHealthcareForm patients={patients} diagnoses={diagnoses} setPatients={setPatients} patientId={patientId} setError={setError} />}
        {entryType === 'healthCheck' && <HealthCheckForm patientId={patientId} patients={patients} setPatients={setPatients} setError={setError} diagnoses={diagnoses}/>}
        {entryType === 'hospital' && <HospitalForm patientId={patientId} patients={patients} setPatients={setPatients} setError={setError} diagnoses={diagnoses}/>}
    </div>);
};

const OccupationalHealthcareForm = ({ diagnoses, patientId, setError, setPatients, patients }: { diagnoses: Diagnosis[], patientId: string, setError: React.Dispatch<React.SetStateAction<string | null>>, patients: Patient[], setPatients: React.Dispatch<React.SetStateAction<Patient[]>> }) => {
    const [date, setDate] = useState<string>('');
    const [specialist, setSpecialist] = useState<string>('');
    const [description, setDescription] = useState<string>('');
    const [employerName, setEmployerName] = useState<string>('');
    const [sickLeaveStart, setSickLeaveStart] = useState<string | null>(null);
    const [sickLeaveEnd, setSickLeaveEnd] = useState<string | null>(null);
    const [diagnosisCodes, setDiagnosisCodes] = useState<string[]>([]);

    const handleDiagnosisCodeClick = (code: string) => {
        const prevClicked = diagnosisCodes.find(d => d === code);
        if (prevClicked) setDiagnosisCodes(diagnosisCodes.filter(d => d !== code));
        else { setDiagnosisCodes(diagnosisCodes.concat(code)); }
    };
    const style = { display: "inline" };

    const handleFormSubmit = async () => {
        const codes: string[] | undefined = diagnosisCodes.length > 0 ? diagnosisCodes : undefined;
        const sickLeave = (sickLeaveStart && sickLeaveEnd) ? { startDate: sickLeaveStart, endDate: sickLeaveEnd } : undefined;

        const newOccupationalHealthcareEntry: NewOccupationalHealthcare = { employerName, specialist, description, date, diagnosisCodes: codes, sickLeave, type: 'OccupationalHealthcare' };
        try {
            const updatedPatientEntries = await patientService.addEntry(patientId, newOccupationalHealthcareEntry);
            console.log(updatedPatientEntries);
            setPatients(patients.map(p => p.id === patientId ? updatedPatientEntries : p));
        } catch (error) {
            console.log(error);
            if (axios.isAxiosError(error)) {
                //handle this
                console.log(error.message);
                setError(`Error ${error.code}: ${error.message}`);
                setTimeout(() => {
                    setError(null);
                }, 5000);
            }
        }

    };
    return (<form onSubmit={handleFormSubmit}>
        <div>date: <input type="date" onChange={(e) => setDate(e.target.value)} required /></div>
        <div>description: <input type="text" value={description} required onChange={(e) => setDescription(e.target.value)} /></div>
        <div>diagnosis codes (optional): {diagnoses.map(d => <p style={style} key={d.code}>{d.code}<input type="checkbox" name="codes" value={d.code} onChange={(e) => handleDiagnosisCodeClick(e.target.value)} /> </p>)}</div>
        <div>specialist: <input type="text" value={specialist} required onChange={(e) => setSpecialist(e.target.value)} /></div>
        <div>employer: <input type="text" value={employerName} required onChange={(e) => setEmployerName(e.target.value)} /></div>
        <div>sick leave (optional)
            <div>
                <div>start: <input type="date" onChange={(e) => setSickLeaveStart(e.target.value)} /></div>
                <div>end: <input type="date" onChange={(e) => setSickLeaveEnd(e.target.value)} /></div>
            </div>
        </div>
        <input type="submit" value={"Add"} />
    </form>);
};

const HealthCheckForm = ({ diagnoses, patientId, setError, setPatients, patients }: { diagnoses: Diagnosis[], patientId: string, setError: React.Dispatch<React.SetStateAction<string | null>>, patients: Patient[], setPatients: React.Dispatch<React.SetStateAction<Patient[]>> }) => {
    const [date, setDate] = useState<string>('');
    const [specialist, setSpecialist] = useState<string>('');
    const [description, setDescription] = useState<string>('');
    const [healthRating, setHealthRating] = useState<number>(0);
    const [diagnosisCodes, setDiagnosisCodes] = useState<string[]>([]);

    const handleDiagnosisCodeClick = (code: string) => {
        const prevClicked = diagnosisCodes.find(d => d === code);
        if (prevClicked) setDiagnosisCodes(diagnosisCodes.filter(d => d !== code));
        else { setDiagnosisCodes(diagnosisCodes.concat(code)); }
    };
    const style = { display: "inline" };

    const handleFormSubmit = async () => {
        const codes: string[] | undefined = diagnosisCodes.length > 0 ? diagnosisCodes : undefined;
        const newHealthCheckEntry: NewHealthCheckEntry = { healthCheckRating: healthRating, specialist, description, date, diagnosisCodes: codes, type: 'HealthCheck' };
        try {
            const updatedPatientEntries = await patientService.addEntry(patientId, newHealthCheckEntry);
            setPatients(patients.map(p => p.id === patientId ? updatedPatientEntries : p));
        } catch (error) {
            console.log(error);
            if (axios.isAxiosError(error)) {
                //handle this
                console.log(error.message);
                setError(`Error ${error.code}: ${error.message}`);
                setTimeout(() => {
                    setError(null);
                }, 5000);
            }
        }

    };
    return (<form onSubmit={handleFormSubmit}>
        <div>date: <input type="date" onChange={(e) => setDate(e.target.value)} required /></div>
        <div>description: <input type="text" value={description} required onChange={(e) => setDescription(e.target.value)} /></div>
        <div>diagnosis codes (optional): {diagnoses.map(d => <p style={style} key={d.code}>{d.code}<input type="checkbox" name="codes" value={d.code} onChange={(e) => handleDiagnosisCodeClick(e.target.value)} /> </p>)}</div>
        <div>specialist: <input type="text" value={specialist} required onChange={(e) => setSpecialist(e.target.value)} /></div>
        <div>health rating
            <div>
                <div>good: <input type="radio" name="rating" onChange={() => setHealthRating(0)} /></div>
                <div>low risk: <input type="radio" name="rating" onChange={() => setHealthRating(1)} /></div>
                <div>moderate risk: <input type="radio" name="rating" onChange={() => setHealthRating(2)} /></div>
                <div>critical risk: <input type="radio" name="rating" onChange={() => setHealthRating(3)} /></div>
            </div>
        </div>
        <input type="submit" value={"Add"} />
    </form>);
};

const HospitalForm = ({ diagnoses, patientId, setError, setPatients, patients }: { diagnoses: Diagnosis[], patientId: string, setError: React.Dispatch<React.SetStateAction<string | null>>, patients: Patient[], setPatients: React.Dispatch<React.SetStateAction<Patient[]>> }) => {
    const [date, setDate] = useState<string>('');
    const [specialist, setSpecialist] = useState<string>('');
    const [description, setDescription] = useState<string>('');
    const [dischargeDate, setDischargeDate] = useState<string>('');
    const [dischargeCriteria, setDischargwCriteria] = useState<string>('');
    const [diagnosisCodes, setDiagnosisCodes] = useState<string[]>([]);

    const handleDiagnosisCodeClick = (code: string) => {
        const prevClicked = diagnosisCodes.find(d => d === code);
        if (prevClicked) setDiagnosisCodes(diagnosisCodes.filter(d => d !== code));
        else { setDiagnosisCodes(diagnosisCodes.concat(code)); }
    };
    const style = { display: "inline" };

    const handleFormSubmit = async () => {
        const codes: string[] | undefined = diagnosisCodes.length > 0 ? diagnosisCodes : undefined;
        const discharge = { date: dischargeDate, criteria: dischargeCriteria }; 

        const newHospitalEntry: NewHospitalEntry = { specialist, description, date, diagnosisCodes: codes, discharge, type: 'Hospital' };
        try {
            const updatedPatientEntries = await patientService.addEntry(patientId, newHospitalEntry);
            console.log(updatedPatientEntries);
            setPatients(patients.map(p => p.id === patientId ? updatedPatientEntries : p));
        } catch (error) {
            console.log(error);
            if (axios.isAxiosError(error)) {
                //handle this
                console.log(error.message);
                setError(`Error ${error.code}: ${error.message}`);
                setTimeout(() => {
                    setError(null);
                }, 5000);
            }
        }

    };
    return (<form onSubmit={handleFormSubmit}>
        <div>date: <input type="date" onChange={(e) => setDate(e.target.value)} required /></div>
        <div>description: <input type="text" value={description} required onChange={(e) => setDescription(e.target.value)} /></div>
        <div>diagnosis codes (optional): {diagnoses.map(d => <p style={style} key={d.code}>{d.code}<input type="checkbox" name="codes" value={d.code} onChange={(e) => handleDiagnosisCodeClick(e.target.value)} /> </p>)}</div>
        <div>specialist: <input type="text" value={specialist} required onChange={(e) => setSpecialist(e.target.value)} /></div>
        <div>discharge
            <div>
                <div>date: <input type="date" required onChange={(e) => setDischargeDate(e.target.value)} /></div>
                <div>criteria: <input type="text" required onChange={(e) => setDischargwCriteria(e.target.value)} /></div>
            </div>
        </div>
        <input type="submit" value={"Add"} />
    </form>);
};

export default NewEntryForm;