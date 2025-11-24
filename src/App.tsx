import { useState, useEffect } from "react";
import axios from "axios";
import { Route, Link, Routes, useMatch } from "react-router-dom";
import { Button, Divider, Container, Typography } from '@mui/material';

import { apiBaseUrl } from "./constants";
import { Diagnosis, Patient } from "./types";

import patientService from "./services/patients";
import diagnosesService from "./services/diagnoses";
import PatientListPage from "./components/PatientListPage";
import PatientPage from "./components/PatientPage";

const App = () => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [diagnoses, setDiagnoses]= useState<Diagnosis[]>([]);

  const match = useMatch('/patients/:id');
  let patient = match ? patients.find(p => p.id === match.params.id) : null;
  if(!patient){
    patient = null;
  }

  useEffect(() => {
    void axios.get<void>(`${apiBaseUrl}/ping`);

    const fetchPatientandDiagnosesList = async () => {
      const patients = await patientService.getAll();
      const diagnoses = await diagnosesService.getAll();

      setPatients(patients);
      setDiagnoses(diagnoses);
    };
    void fetchPatientandDiagnosesList();
  }, []);
  
  return (
    <div className="App">
        <Container>
          <Typography variant="h3" style={{ marginBottom: "0.5em" }}>
            Patientor
          </Typography>
          <Button component={Link} to="/" variant="contained" color="primary">
            Home
          </Button>
          <Divider hidden />
          <Routes>
            <Route path="/" element={<PatientListPage patients={patients} setPatients={setPatients} />} />
            <Route path="/patients/:id" element={<PatientPage patients={patients} patient={patient} diagnoses={diagnoses} setPatients = {setPatients}/>}/>
          </Routes>
        </Container>
    </div>
  );
};

export default App;
