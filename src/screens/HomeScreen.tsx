import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  Image,
  StatusBar,
} from 'react-native';

// Mock patient data
const mockPatients: Patient[] = [
  {
    id: '1',
    name: 'Margaret Johnson',
    age: 78,
    room: '101A',
    condition: 'Dementia',
    avatar: '👵🏻',
    lastNote: '2024-01-15',
    status: 'stable'
  },
  {
    id: '2',
    name: 'Robert Williams',
    age: 82,
    room: '102B',
    condition: 'Diabetes',
    avatar: '👴🏻',
    lastNote: '2024-01-15',
    status: 'attention'
  },
  {
    id: '3',
    name: 'Dorothy Miller',
    age: 75,
    room: '103A',
    condition: 'Arthritis',
    avatar: '👵🏼',
    lastNote: '2024-01-14',
    status: 'stable'
  },
  {
    id: '4',
    name: 'Frank Davis',
    age: 79,
    room: '104B',
    condition: 'Heart Disease',
    avatar: '👴🏽',
    lastNote: '2024-01-14',
    status: 'critical'
  },
  {
    id: '5',
    name: 'Helen Garcia',
    age: 73,
    room: '105A',
    condition: 'Hypertension',
    avatar: '👵🏻',
    lastNote: '2024-01-13',
    status: 'stable'
  },
  {
    id: '6',
    name: 'Charles Brown',
    age: 85,
    room: '106B',
    condition: 'Alzheimer\'s',
    avatar: '👴🏻',
    lastNote: '2024-01-13',
    status: 'attention'
  }
];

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

interface HomeScreenProps {
  onPatientSelect: (patient: Patient) => void;
  onLogout: () => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onPatientSelect, onLogout }) => {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'stable' | 'attention' | 'critical'>('all');
  const [showMenu, setShowMenu] = useState(false);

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

  const filteredPatients = selectedFilter === 'all' 
    ? mockPatients 
    : mockPatients.filter(patient => patient.status === selectedFilter);

  const renderPatientCard = ({ item }: { item: Patient }) => (
    <TouchableOpacity
      style={[
        styles.patientCard,
        { borderColor: getStatusColor(item.status) }
      ]}
      onPress={() => onPatientSelect(item)}
      activeOpacity={0.7}
    >
      {item.status === 'attention' && (
        <View style={styles.warningIcon}>
          <Text style={styles.iconText}>⚠</Text>
        </View>
      )}
      {item.status === 'critical' && (
        <View style={styles.criticalIcon}>
          <Text style={styles.iconText}>⚠</Text>
        </View>
      )}
      <View style={styles.patientInfo}>
        <View style={styles.avatarContainer}>
          <Text style={styles.avatar}>{item.avatar}</Text>
        </View>
        
        <View style={styles.patientDetails}>
          <Text style={styles.patientName} numberOfLines={2}>{item.name}</Text>
          <Text style={styles.patientRoom}>Room {item.room}</Text>
          <Text style={styles.patientCondition} numberOfLines={1}>{item.condition}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );


  const getFilterCounts = () => {
    return {
      all: mockPatients.length,
      stable: mockPatients.filter(p => p.status === 'stable').length,
      attention: mockPatients.filter(p => p.status === 'attention').length,
      critical: mockPatients.filter(p => p.status === 'critical').length,
    };
  };

  const filterCounts = getFilterCounts();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerSpacer} />
        <Text style={styles.caregiverName}>Sarah Johnson, RN</Text>
        <TouchableOpacity 
          style={styles.hamburgerButton} 
          onPress={() => setShowMenu(!showMenu)}
        >
          <View style={styles.hamburgerLine} />
          <View style={styles.hamburgerLine} />
          <View style={styles.hamburgerLine} />
        </TouchableOpacity>
        
      </View>

      {/* Interactive Stats/Filters */}
      <View style={styles.statsContainer}>
        <TouchableOpacity 
          style={[
            styles.statCard, 
            selectedFilter === 'all' && styles.statCardActive
          ]}
          onPress={() => setSelectedFilter('all')}
        >
          <Text style={styles.statNumber}>{mockPatients.length}</Text>
          <Text style={styles.statLabel}>All</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[
            styles.statCard, 
            { borderLeftColor: '#10B981' },
            selectedFilter === 'stable' && styles.statCardActive
          ]}
          onPress={() => setSelectedFilter('stable')}
        >
          <Text style={[styles.statNumber, { color: '#10B981' }]}>{filterCounts.stable}</Text>
          <Text style={styles.statLabel}>Stable</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[
            styles.statCard, 
            { borderLeftColor: '#F59E0B' },
            selectedFilter === 'attention' && styles.statCardActive
          ]}
          onPress={() => setSelectedFilter('attention')}
        >
          <Text style={[styles.statNumber, { color: '#F59E0B' }]}>{filterCounts.attention}</Text>
          <Text style={styles.statLabel}>Attention</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[
            styles.statCard, 
            { borderLeftColor: '#EF4444' },
            selectedFilter === 'critical' && styles.statCardActive
          ]}
          onPress={() => setSelectedFilter('critical')}
        >
          <Text style={[styles.statNumber, { color: '#EF4444' }]}>{filterCounts.critical}</Text>
          <Text style={styles.statLabel}>Critical</Text>
        </TouchableOpacity>
      </View>

      {/* Patient List */}
      <FlatList
        data={filteredPatients}
        renderItem={renderPatientCard}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        numColumns={3}
        key="three-columns"
      />

      {/* Sidebar */}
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
                  onLogout();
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
  caregiverName: {
    flex: 1,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '600',
    color: '#1E293B',
  },
  headerSpacer: {
    width: 60,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 18,
    gap: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 16,
    borderLeftWidth: 6,
    borderLeftColor: '#3B82F6',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    alignItems: 'center',
    minHeight: 90,
    justifyContent: 'center',
  },
  statNumber: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#3B82F6',
    marginBottom: 6,
    textAlign: 'center',
    width: '100%',
  },
  statLabel: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: 18,
    width: '100%',
  },
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingBottom: 20,
    gap: 10,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#E2E8F0',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  filterButtonActive: {
    backgroundColor: '#3B82F6',
    borderColor: '#3B82F6',
  },
  filterButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#64748B',
  },
  filterButtonTextActive: {
    color: '#FFFFFF',
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  patientCard: {
    backgroundColor: '#FFFFFF',
    marginBottom: 8,
    marginHorizontal: 4,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    flex: 1,
    maxWidth: '31%',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  patientInfo: {
    flexDirection: 'column',
    padding: 12,
    alignItems: 'center',
    minHeight: 240,
  },
  avatarContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
    borderWidth: 3,
    borderColor: '#E2E8F0',
  },
  avatar: {
    fontSize: 60,
  },
  patientDetails: {
    flex: 1,
    alignItems: 'center',
    width: '100%',
  },
  patientName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
    textAlign: 'center',
    lineHeight: 18,
  },
  warningIcon: {
    position: 'absolute',
    top: 10,
    left: 10,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#F59E0B',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
    paddingBottom: 1,
  },
  criticalIcon: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#EF4444',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
    paddingBottom: 1,
  },
  iconText: {
    fontSize: 22,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  statCardActive: {
    backgroundColor: '#EBF4FF',
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 16,
    transform: [{ translateY: -2 }],
  },
  patientRoom: {
    fontSize: 12,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 2,
  },
  patientCondition: {
    fontSize: 11,
    color: '#64748B',
    textAlign: 'center',
    fontStyle: 'italic',
    marginTop: 0,
  },
});

export default HomeScreen;
