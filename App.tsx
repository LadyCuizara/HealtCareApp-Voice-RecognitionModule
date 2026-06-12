import React, { useState } from 'react';
import {
  StatusBar,
} from 'react-native';
import LoginScreen from './src/screens/LoginScreen';
import HomeScreen from './src/screens/HomeScreen';
import PatientDetailScreen from './src/screens/PatientDetailScreen';
import CreateNoteScreen from './src/screens/CreateNoteScreen';

type Screen = 'login' | 'home' | 'patientDetail' | 'createNote';

interface Patient {
  id: string;
  name: string;
  age: number;
  room: string;
  condition: string;
  avatar: string;
  lastNote: string;
  status: 'stable' | 'attention' | 'critical';
}

const App = (): React.JSX.Element => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('login');
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [noteType, setNoteType] = useState<'note' | 'report'>('note');
  const [newNote, setNewNote] = useState<string | undefined>(undefined);

  const handleLogin = () => {
    setCurrentScreen('home');
  };

  const handleLogout = () => {
    setCurrentScreen('login');
    setSelectedPatient(null);
  };

  const handlePatientSelect = (patient: Patient) => {
    setSelectedPatient(patient);
    setCurrentScreen('patientDetail');
  };

  const handleBackToHome = () => {
    setCurrentScreen('home');
    setSelectedPatient(null);
  };

  const handleCreateNote = (patient: Patient) => {
    setSelectedPatient(patient);
    setNoteType('note');
    setCurrentScreen('createNote');
  };

  const handleCreateReport = (patient: Patient) => {
    setSelectedPatient(patient);
    setNoteType('report');
    setCurrentScreen('createNote');
  };

  const handleBackToPatientDetail = () => {
    setCurrentScreen('patientDetail');
  };

  const handleSaveNote = (content: string) => {
    // In a real app, this would save to a database
    console.log('Saving note:', content);
    setNewNote(content);
    setCurrentScreen('patientDetail');
  };

  const renderCurrentScreen = () => {
    switch (currentScreen) {
      case 'login':
        return <LoginScreen onLogin={handleLogin} />;
      
      case 'home':
        return (
          <HomeScreen
            onPatientSelect={handlePatientSelect}
            onLogout={handleLogout}
          />
        );
      
      case 'patientDetail':
        return selectedPatient ? (
          <PatientDetailScreen
            patient={selectedPatient}
            onBack={handleBackToHome}
            onCreateNote={handleCreateNote}
            onCreateReport={handleCreateReport}
            newNote={newNote}
          />
        ) : null;
      
      case 'createNote':
        return selectedPatient ? (
          <CreateNoteScreen
            patient={selectedPatient}
            noteType={noteType}
            onBack={handleBackToPatientDetail}
            onSave={handleSaveNote}
          />
        ) : null;
      
      default:
        return <LoginScreen onLogin={handleLogin} />;
    }
  };

  return (
    <>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#F8FAFC"
      />
      {renderCurrentScreen()}
    </>
  );
};

export default App;
