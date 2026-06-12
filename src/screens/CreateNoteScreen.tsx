import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  StatusBar,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Image,
} from 'react-native';

// TypeScript declarations for Web Speech API
declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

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

interface CreateNoteScreenProps {
  patient: Patient;
  noteType: 'note' | 'report';
  onBack: () => void;
  onSave: (content: string) => void;
}

const CreateNoteScreen: React.FC<CreateNoteScreenProps> = ({
  patient,
  noteType,
  onBack,
  onSave,
}) => {
  const [noteContent, setNoteContent] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);

  // Simulate recording timer
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    } else {
      setRecordingTime(0);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const [recognitionInstance, setRecognitionInstance] = useState<any>(null);
  const [interimText, setInterimText] = useState('');

  const handleVoiceRecording = async () => {
    if (isRecording) {
      // Stop recording
      if (recognitionInstance) {
        recognitionInstance.stop();
        setRecognitionInstance(null);
      }
      setIsRecording(false);
      setIsProcessing(false);
      setInterimText('');
    } else {
      // Start recording with live voice recognition
      setIsRecording(true);
      setIsProcessing(false);

      // Check if browser supports speech recognition
      const isWeb = typeof globalThis !== 'undefined' && typeof (globalThis as any).window !== 'undefined';
      if (isWeb && (typeof (globalThis as any).webkitSpeechRecognition !== 'undefined' || typeof (globalThis as any).SpeechRecognition !== 'undefined')) {
        const SpeechRecognition = (globalThis as any).SpeechRecognition || (globalThis as any).webkitSpeechRecognition;
        const recognition = new SpeechRecognition();

        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-US';

        recognition.onresult = (event: any) => {
          let finalTranscript = '';
          let newInterimText = '';

          for (let i = event.resultIndex; i < event.results.length; i++) {
            const transcript = event.results[i][0].transcript;
            if (event.results[i].isFinal) {
              finalTranscript += transcript;
            } else {
              newInterimText += transcript;
            }
          }

          // Update interim text for live feedback
          setInterimText(newInterimText);

          // Add final results and clear interim text
          if (finalTranscript.trim()) {
            setNoteContent(prev => {
              // Remove any existing interim text from the end
              const contentWithoutInterim = prev.replace(new RegExp(interimText + '$'), '');
              return contentWithoutInterim + (contentWithoutInterim ? ' ' : '') + finalTranscript.trim();
            });
            setInterimText('');
          }
        };

        recognition.onerror = (event: any) => {
          console.error('Speech recognition error:', event.error);
          setIsRecording(false);
          setIsProcessing(false);
          setRecognitionInstance(null);
          Alert.alert('Voice Recognition Error', 'Unable to access microphone. Please check your permissions.');
        };

        recognition.onend = () => {
          setIsRecording(false);
          setIsProcessing(false);
          setRecognitionInstance(null);
        };

        setRecognitionInstance(recognition);
        recognition.start();
      } else {
        // Fallback for browsers that don't support speech recognition
        Alert.alert('Voice Recognition Not Supported', 'Your browser does not support voice recognition. Please use a modern browser like Chrome or Safari.');
        setIsRecording(false);
        setIsProcessing(false);
      }
    }
  };

  const handleSave = () => {
    if (!noteContent.trim()) {
      Alert.alert('Validation Error', 'Please enter some content for the note.');
      return;
    }

    onSave(noteContent);
  };

  const handleClear = () => {
    Alert.alert(
      'Clear Content',
      'Are you sure you want to clear all content?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Clear', onPress: () => setNoteContent('') }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardAvoidingView}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>
            Add Note
          </Text>
          <View style={styles.headerSpacer} />
        </View>

        {/* Patient Info */}
        <View style={styles.patientInfo}>
          <Text style={styles.patientName}>{patient.name}</Text>
          <Text style={styles.patientDetails}>
            Room {patient.room} • {patient.condition}
          </Text>
        </View>

        {/* Text Input Section */}
        <View style={styles.textSection}>
          <TextInput
            style={styles.textInput}
            placeholder="Write your note here..."
            placeholderTextColor="#9CA3AF"
            value={noteContent + (interimText ? (noteContent ? ' ' : '') + interimText : '')}
            onChangeText={(text) => {
              // Only update if the change comes from manual typing (not voice recognition)
              if (!isRecording) {
                setNoteContent(text);
                setInterimText('');
              }
            }}
            multiline
            textAlignVertical="top"
            scrollEnabled={false}
          />
          
          {/* Bottom Controls */}
          <View style={styles.bottomControls}>
            <TouchableOpacity
              style={styles.clearButton}
              onPress={() => setNoteContent('')}
            >
              <Text style={styles.clearButtonText}>Clear</Text>
            </TouchableOpacity>
            
            {/* Microphone Button - Overlapping */}
            <TouchableOpacity
              style={[
                styles.microphoneButton,
                isRecording && styles.microphoneButtonActive,
                isProcessing && styles.microphoneButtonProcessing
              ]}
              onPress={handleVoiceRecording}
              disabled={isProcessing}
            >
                          {isProcessing ? (
              <Text style={styles.microphoneIcon}>⏳</Text>
            ) : isRecording ? (
              <Text style={styles.microphoneIcon}>⏹️</Text>
            ) : (
              <Image 
                source={{ uri: 'https://www.iconpacks.net/icons/1/free-microphone-icon-342-thumb.png' }}
                style={styles.microphoneImage}
                resizeMode="contain"
              />
            )}
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.submitButton}
              onPress={handleSave}
            >
              <Text style={styles.submitButtonText}>Submit</Text>
            </TouchableOpacity>
          </View>
          
          {isRecording && (
            <View style={styles.recordingIndicator}>
              <View style={styles.recordingDot} />
              <Text style={styles.recordingText}>Recording... {formatTime(recordingTime)}</Text>
            </View>
          )}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  header: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  headerSpacer: {
    width: 60, // To balance the back button on the left
  },
  backButton: {
    padding: 8,
  },
  backButtonText: {
    fontSize: 16,
    color: '#EF4444',
    fontWeight: '600',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  patientInfo: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    marginHorizontal: 20,
    marginTop: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  patientName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 4,
  },
  patientDetails: {
    fontSize: 14,
    color: '#64748B',
  },
  textSection: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    margin: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
    flex: 1,
    justifyContent: 'space-between',
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    padding: 16,
    fontSize: 16,
    color: '#1F2937',
    flex: 1,
    backgroundColor: '#FAFAFA',
    textAlignVertical: 'top',
    marginBottom: 20,
  },
  bottomControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
    gap: 0,
  },
  clearButton: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderTopLeftRadius: 25,
    borderBottomLeftRadius: 25,
    borderTopRightRadius: 0,
    borderBottomRightRadius: 0,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRightWidth: 0,
    marginRight: 0,
    zIndex: 1,
  },
  clearButtonText: {
    color: '#6B7280',
    fontSize: 14,
    fontWeight: '600',
  },
  microphoneButton: {
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: '#3B82F6',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 12,
    transform: [{ translateY: -10 }],
    zIndex: 2,
  },
  microphoneButtonActive: {
    backgroundColor: '#EF4444',
    transform: [{ translateY: -10 }, { scale: 1.1 }],
  },
  microphoneButtonProcessing: {
    backgroundColor: '#F59E0B',
    transform: [{ translateY: -10 }, { scale: 1.05 }],
  },
  microphoneIcon: {
    fontSize: 50,
  },
  microphoneImage: {
    width: 50,
    height: 50,
    tintColor: '#FFFFFF',
  },
  submitButton: {
    backgroundColor: '#10B981',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderTopLeftRadius: 0,
    borderBottomLeftRadius: 0,
    borderTopRightRadius: 25,
    borderBottomRightRadius: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
    borderLeftWidth: 0,
    marginLeft: 0,
    zIndex: 1,
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  recordingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
  },
  recordingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#EF4444',
    marginRight: 8,
  },
  recordingText: {
    fontSize: 14,
    color: '#EF4444',
    fontWeight: '500',
  },
});

export default CreateNoteScreen;
