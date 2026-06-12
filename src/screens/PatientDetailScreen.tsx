import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  FlatList,
} from 'react-native';

interface Note {
  id: string;
  content: string;
  date: string;
  time: string;
  author: string;
  type: 'note' | 'report';
  priority: 'normal' | 'warning' | 'critical';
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

interface PatientDetailScreenProps {
  patient: Patient;
  onBack: () => void;
  onCreateNote: (patient: Patient) => void;
  onCreateReport: (patient: Patient) => void;
  newNote?: string; // Add this prop to receive new notes
}

// Mock notes data - sorted by date (most recent first)
const mockNotes: Note[] = [
  {
    id: '1',
    content: 'Patient showed good appetite during breakfast. Completed morning medication routine without issues. Participated actively in group activities.',
    date: '2024-01-15',
    time: '14:30',
    author: 'Sarah Johnson, RN',
    type: 'note',
    priority: 'normal'
  },
  {
    id: '2',
    content: 'Blood pressure elevated: 160/95 mmHg. Patient complained of severe headache and dizziness. Administered prescribed medication. Doctor notified. Continuous monitoring required.',
    date: '2024-01-15',
    time: '09:15',
    author: 'Mike Rodriguez, LPN',
    type: 'note',
    priority: 'critical'
  },
  {
    id: '3',
    content: 'Weekly health assessment completed. Overall condition stable. Medication compliance excellent. Recommend continued current treatment plan.',
    date: '2024-01-14',
    time: '16:45',
    author: 'Dr. Emma Wilson',
    type: 'report',
    priority: 'normal'
  },
  {
    id: '4',
    content: 'Patient had restless night. Sleep pattern irregular. Missed morning medication. Family visit in afternoon improved mood. Consider sleep aid consultation.',
    date: '2024-01-14',
    time: '08:00',
    author: 'David Chen, Night Supervisor',
    type: 'note',
    priority: 'warning'
  },
  {
    id: '5',
    content: 'Physical therapy session completed successfully. Patient showed improvement in mobility. Continue current exercise routine.',
    date: '2024-01-13',
    time: '11:30',
    author: 'Lisa Martinez, PT',
    type: 'note',
    priority: 'normal'
  },
  {
    id: '6',
    content: 'Shift Report - Day Shift: Patient stable throughout the day. All medications administered on time. Vitals within normal range. No incidents reported.',
    date: '2024-01-13',
    time: '19:00',
    author: 'Sarah Johnson, RN',
    type: 'report',
    priority: 'normal'
  }
];

const PatientDetailScreen: React.FC<PatientDetailScreenProps> = ({
  patient,
  onBack,
  onCreateNote,
  onCreateReport,
  newNote,
}) => {
  const [selectedTab, setSelectedTab] = useState<'notes' | 'reports'>('notes');
  const [showMenu, setShowMenu] = useState(false);
  const [expandedNotes, setExpandedNotes] = useState<Set<string>>(new Set());
  const [notes, setNotes] = useState<Note[]>(mockNotes);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'stable':
        return '#10B981';
      case 'attention':
        return '#F59E0B';
      case 'critical':
        return '#EF4444';
      default:
        return '#6B7280';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'stable':
        return 'Stable';
      case 'attention':
        return 'Needs Attention';
      case 'critical':
        return 'Critical';
      default:
        return 'Unknown';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'normal':
        return '#10B981';
      case 'warning':
        return '#F59E0B';
      case 'critical':
        return '#EF4444';
      default:
        return '#6B7280';
    }
  };

  const toggleNoteExpansion = (noteId: string) => {
    const newExpanded = new Set(expandedNotes);
    if (newExpanded.has(noteId)) {
      newExpanded.delete(noteId);
    } else {
      newExpanded.add(noteId);
    }
    setExpandedNotes(newExpanded);
  };

  // Add new note to the list when received
  React.useEffect(() => {
    if (newNote) {
      const newNoteEntry: Note = {
        id: Date.now().toString(),
        content: newNote,
        date: new Date().toISOString().split('T')[0],
        time: new Date().toLocaleTimeString('en-US', { 
          hour: '2-digit', 
          minute: '2-digit',
          hour12: false 
        }),
        author: 'Sarah Johnson, RN',
        type: 'note',
        priority: 'normal'
      };
      setNotes(prev => [newNoteEntry, ...prev]);
    }
  }, [newNote]);

  const filteredNotes = selectedTab === 'notes' 
    ? notes.filter(note => note.type === 'note')
    : notes.filter(note => note.type === 'report');

  const renderNoteCard = ({ item }: { item: Note }) => {
    const isExpanded = expandedNotes.has(item.id);
    const shortContent = item.content.length > 100 ? 
      item.content.substring(0, 100) + '...' : item.content;

    return (
      <TouchableOpacity
        style={[
          styles.noteCard,
          { borderLeftColor: getPriorityColor(item.priority) }
        ]}
        onPress={() => toggleNoteExpansion(item.id)}
        activeOpacity={0.7}
      >
        <View style={styles.noteHeader}>
          <View style={styles.noteInfo}>
            <Text style={styles.noteAuthor}>{item.author}</Text>
            <Text style={styles.noteDateTime}>{item.date} at {item.time}</Text>
          </View>
          <View style={styles.noteBadges}>
            <View style={[
              styles.priorityBadge,
              { backgroundColor: getPriorityColor(item.priority) }
            ]}>
              <Text style={styles.badgeText}>
                {item.priority.charAt(0).toUpperCase() + item.priority.slice(1)}
              </Text>
            </View>
            <View style={[
              styles.noteTypeBadge,
              { backgroundColor: item.type === 'report' ? '#3B82F6' : '#64748B' }
            ]}>
              <Text style={styles.badgeText}>
                {item.type === 'report' ? 'Report' : 'Note'}
              </Text>
            </View>
          </View>
        </View>
        <Text style={styles.noteContent}>
          {isExpanded ? item.content : shortContent}
        </Text>
        {item.content.length > 100 && (
          <Text style={styles.expandText}>
            {isExpanded ? 'Tap to collapse' : 'Tap to expand'}
          </Text>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.caregiverName}>Sarah Johnson, RN</Text>
        <TouchableOpacity 
          style={styles.hamburgerButton} 
          onPress={() => setShowMenu(!showMenu)}
        >
          <View style={styles.hamburgerLine} />
          <View style={styles.hamburgerLine} />
          <View style={styles.hamburgerLine} />
        </TouchableOpacity>
        
        {showMenu && (
          <>
            <TouchableOpacity 
              style={styles.sidebarOverlay} 
              onPress={() => setShowMenu(false)}
              activeOpacity={1}
            />
            <View style={styles.sidebar}>
              <View style={styles.sidebarHeader}>
                <Text style={styles.sidebarTitle}>Menu</Text>
              </View>
              <View style={styles.sidebarContent}>
                <TouchableOpacity 
                  style={styles.menuItem} 
                  onPress={() => setShowMenu(false)}
                >
                  <Text style={styles.menuItemIcon}>👤</Text>
                  <Text style={styles.menuItemText}>Profile</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.menuItem} 
                  onPress={() => setShowMenu(false)}
                >
                  <Text style={styles.menuItemIcon}>⚙️</Text>
                  <Text style={styles.menuItemText}>Settings</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.sidebarFooter}>
                <TouchableOpacity 
                  style={[styles.menuItem, styles.logoutMenuItem]} 
                  onPress={() => {
                    setShowMenu(false);
                    onBack();
                  }}
                >
                  <Text style={styles.menuItemIcon}>🚪</Text>
                  <Text style={[styles.menuItemText, styles.logoutText]}>Logout</Text>
                </TouchableOpacity>
                <View style={styles.companyInfo}>
                  <Text style={styles.companyName}>CareConnect</Text>
                  <Text style={styles.companyTagline}>Elderly Care Management</Text>
                </View>
              </View>
            </View>
          </>
        )}
      </View>

      {/* Patient Info Section */}
      <View style={styles.patientSection}>
        <View style={styles.patientCard}>
          <View style={styles.avatarContainer}>
            <Text style={styles.avatar}>{patient.avatar}</Text>
          </View>
          <View style={styles.patientInfo}>
            <Text style={styles.patientName}>{patient.name}</Text>
            <Text style={styles.patientAge}>Age: {patient.age}</Text>
            <Text style={styles.patientCondition}>{patient.condition}</Text>
            <Text style={styles.patientRecommendations}>
              Regular monitoring, medication compliance, encourage social activities
            </Text>
            <View style={styles.statusContainer}>
              <View style={[
                styles.statusDot,
                { backgroundColor: getStatusColor(patient.status) }
              ]} />
              <Text style={[
                styles.statusText,
                { color: getStatusColor(patient.status) }
              ]}>
                {getStatusText(patient.status)} • Room {patient.room}
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionContainer}>
        <TouchableOpacity
          style={[styles.actionButton, styles.createNoteButton]}
          onPress={() => onCreateNote(patient)}
        >
          <Text style={styles.actionButtonText}>📝 Create Note</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.actionButton, styles.createReportButton]}
          onPress={() => onCreateReport(patient)}
        >
          <Text style={styles.actionButtonText}>📋 Create Report</Text>
        </TouchableOpacity>
      </View>

      {/* Tab Navigation */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[
            styles.tabButton,
            selectedTab === 'notes' && styles.tabButtonActive
          ]}
          onPress={() => setSelectedTab('notes')}
        >
          <Text style={[
            styles.tabButtonText,
            selectedTab === 'notes' && styles.tabButtonTextActive
          ]}>
            Notes ({notes.filter(n => n.type === 'note').length})
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.tabButton,
            selectedTab === 'reports' && styles.tabButtonActive
          ]}
          onPress={() => setSelectedTab('reports')}
        >
          <Text style={[
            styles.tabButtonText,
            selectedTab === 'reports' && styles.tabButtonTextActive
          ]}>
            Reports ({notes.filter(n => n.type === 'report').length})
          </Text>
        </TouchableOpacity>
      </View>

      {/* Notes/Reports List */}
      <FlatList
        data={filteredNotes}
        renderItem={renderNoteCard}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              No {selectedTab} found for this patient
            </Text>
            <Text style={styles.emptySubtext}>
              Create the first {selectedTab.slice(0, -1)} using the buttons above
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  hamburgerButton: {
    padding: 8,
    backgroundColor: '#F8FAFC',
    borderWidth: 2,
    borderColor: '#E2E8F0',
    borderRadius: 6,
    width: 40,
    height: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  hamburgerLine: {
    width: 20,
    height: 3,
    backgroundColor: '#1E293B',
    marginBottom: 4,
    borderRadius: 2,
    alignSelf: 'center',
  },
  caregiverName: {
    flex: 1,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '600',
    color: '#1E293B',
  },
  backButton: {
    padding: 8,
  },
  backButtonText: {
    fontSize: 16,
    color: '#3B82F6',
    fontWeight: '600',
  },
  sidebarOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    zIndex: 1000,
  },
  sidebar: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '90%',
    maxWidth: 400,
    height: '100%',
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 10,
    zIndex: 1001,
  },
  sidebarHeader: {
    padding: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  sidebarTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1E293B',
  },
  sidebarContent: {
    flex: 1,
    paddingTop: 20,
  },
  sidebarFooter: {
    padding: 24,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  menuItem: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuItemIcon: {
    fontSize: 16,
    marginRight: 12,
  },
  menuItemText: {
    fontSize: 16,
    color: '#374151',
  },
  logoutMenuItem: {
    marginBottom: 20,
  },
  logoutText: {
    color: '#EF4444',
  },
  companyInfo: {
    alignItems: 'center',
  },
  companyName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#3B82F6',
    marginBottom: 4,
  },
  companyTagline: {
    fontSize: 14,
    color: '#64748B',
  },
  patientSection: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  patientCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 20,
    borderWidth: 3,
    borderColor: '#E2E8F0',
  },
  avatar: {
    fontSize: 50,
  },
  patientInfo: {
    flex: 1,
  },
  patientName: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 8,
  },
  patientAge: {
    fontSize: 16,
    color: '#64748B',
    marginBottom: 6,
  },
  patientCondition: {
    fontSize: 18,
    color: '#374151',
    fontWeight: '600',
    marginBottom: 8,
  },
  patientRecommendations: {
    fontSize: 14,
    color: '#64748B',
    fontStyle: 'italic',
    lineHeight: 20,
    marginBottom: 12,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  statusText: {
    fontSize: 14,
    fontWeight: '600',
  },
  actionContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 20,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  createNoteButton: {
    backgroundColor: '#10B981',
  },
  createReportButton: {
    backgroundColor: '#3B82F6',
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  tabContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
    alignItems: 'center',
  },
  tabButtonActive: {
    borderBottomColor: '#3B82F6',
  },
  tabButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#64748B',
  },
  tabButtonTextActive: {
    color: '#3B82F6',
    fontWeight: '600',
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  noteCard: {
    backgroundColor: '#FFFFFF',
    marginBottom: 12,
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  noteHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  noteInfo: {
    flex: 1,
  },
  noteAuthor: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 4,
  },
  noteDateTime: {
    fontSize: 13,
    color: '#64748B',
  },
  noteBadges: {
    flexDirection: 'row',
    gap: 6,
  },
  priorityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  noteTypeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 11,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  noteContent: {
    fontSize: 15,
    color: '#374151',
    lineHeight: 22,
  },
  expandText: {
    fontSize: 12,
    color: '#3B82F6',
    fontWeight: '500',
    marginTop: 8,
    textAlign: 'center',
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 18,
    color: '#64748B',
    fontWeight: '500',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#9CA3AF',
    textAlign: 'center',
  },
});

export default PatientDetailScreen;
