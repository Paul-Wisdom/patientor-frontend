import { useNavigate } from "react-router-dom";
import { Diagnosis, Patient } from "../../types";
import EntryComponent from "./Entry";
import NewEntryForm from "./NewEntryForm";

const PatientPage = ({ patient, patients, diagnoses, setPatients }: {patients: Patient[], patient: Patient | null, diagnoses: Diagnosis[], setPatients: React.Dispatch<React.SetStateAction<Patient[]>> }) => {
    const navigate = useNavigate();
    if (!patient) {
        navigate('/');
    } else {
        return (<div>
            <div><h2>{patient.name}</h2><p>{patient.gender}</p></div>
            <div>
                <p>ssn: {patient.ssn}</p>
                <p>occupation: {patient.occupation}</p>
            </div>
            <NewEntryForm diagnoses={diagnoses} patientId={patient.id} setPatients={setPatients} patients={patients}/>
            <h3>entries</h3>
            {patient.entries.map(e => <EntryComponent entry={e} diagnoses={diagnoses} key={e.id} />)}

        </div>);
    }
};

export default PatientPage;

