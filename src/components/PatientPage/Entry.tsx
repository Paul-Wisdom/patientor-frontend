import { Diagnosis, Entry, HealthCheckEntry, HospitalEntry, OccupationalHealthcareEntry } from "../../types";
import HealthRatingBar from "../HealthRatingBar";


const EntryComponent = ({ entry, diagnoses }: { entry: Entry, diagnoses: Diagnosis[] }) => {
    switch (entry.type) {
        case 'OccupationalHealthcare':
            return (<OccupationalHealthcare entry={entry} diagnoses={diagnoses} />);
        case 'HealthCheck':
            return (<HealthCheck entry={entry} diagnoses={diagnoses} />);
        case 'Hospital':
            return (<Hospital entry={entry} diagnoses={diagnoses} />);

    }
};


const OccupationalHealthcare = ({ entry, diagnoses }: { entry: OccupationalHealthcareEntry, diagnoses: Diagnosis[] }) => {
    return (
        <div>
            <div>Type: Occupational Health Care</div>
            <div><p>{entry.date} <b>{entry.employerName}</b></p></div>
            <div><i>{entry.description}</i></div>
            <ul>{entry.diagnosisCodes?.map(c => <li key={c}><DiagnosisCodes code={c} diagnoses={diagnoses} /></li>)}</ul>
            {entry.sickLeave ? <div><h4>sick leave:</h4>
                <div>
                    <div><p>from: {entry.sickLeave.startDate}</p></div>

                    <div><p>to: {entry.sickLeave.endDate}</p></div>
                </div>
            </div> : <></>}
            <p>Diagnosed by {entry.specialist}</p>

        </div>
    );
};

const Hospital = ({ entry, diagnoses }: { entry: HospitalEntry, diagnoses: Diagnosis[] }) => {
    return (
        <div>
            <div>Type: Hospital</div>
            <div><p>{entry.date} </p></div>
            <div><i>{entry.description}</i></div>
            <ul>{entry.diagnosisCodes?.map(c => <li key={c}><DiagnosisCodes code={c} diagnoses={diagnoses} /></li>)}</ul>
            <div><h4>discharge info:</h4>
                <div>
                    <p>date: {entry.discharge.date}</p>
                    <p>criteria: {entry.discharge.criteria}</p>
                </div>
            </div>
            <p>Diagnosed by {entry.specialist}</p>

        </div>
    );
};

const HealthCheck = ({ entry, diagnoses }: { entry: HealthCheckEntry, diagnoses: Diagnosis[] }) => {
    return (
        <div>
            <div>Type: Health Check</div>
            <div><p>{entry.date} </p></div>
            <div><i>{entry.description}</i></div>
            <ul>{entry.diagnosisCodes?.map(c => <li key={c}><DiagnosisCodes code={c} diagnoses={diagnoses} /></li>)}</ul>
            <HealthRatingBar rating={entry.healthCheckRating} showText={true} />
            <p>Diagnosed by {entry.specialist}</p>

        </div>
    );
};

const DiagnosisCodes = ({ code, diagnoses }: { code: string, diagnoses: Diagnosis[] }) => {
    const diagnosis = diagnoses.find(d => d.code === code);

    if (diagnosis) {
        return (
            <div>{diagnosis.code} {diagnosis.name}</div>
        );
    }

};
export default EntryComponent;