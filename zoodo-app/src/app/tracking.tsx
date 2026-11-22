import { useCallback, useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getCourses, type Course } from '../../api';

export default function TrackingScreen() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [error, setError] = useState(false);

  const refreshCourses = useCallback(async () => {
    try {
      const currentCourses = await getCourses();
      setCourses(currentCourses);
      setSelectedCourse((selected) => selected
        ? currentCourses.find((course) => course.id === selected.id) ?? selected
        : null);
      setError(false);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshCourses();
    const interval = setInterval(refreshCourses, 5000);
    return () => clearInterval(interval);
  }, [refreshCourses]);

  const getStatusColor = (statut: string) => {
    switch (statut) {
      case 'en_attente': return '#FF9800';
      case 'acceptee':
      case 'en_cours': return '#2196F3';
      case 'terminee': return '#4CAF50';
      default: return '#999';
    }
  };

  const getStatusText = (statut: string) => {
    switch (statut) {
      case 'en_attente': return '⏳ En attente';
      case 'acceptee': return '✅ Acceptée';
      case 'en_cours': return '🚗 En cours';
      case 'terminee': return '✅ Terminée';
      default: return statut;
    }
  };

  const getStatusSteps = (statut: string) => {
    const steps = [
      { key: 'created', label: 'Course créée', completed: true },
      { key: 'pending', label: 'Recherche d’un chauffeur', completed: statut !== 'en_attente' },
      { key: 'accepted', label: 'Chauffeur accepté', completed: statut === 'acceptee' || statut === 'en_cours' || statut === 'terminee' },
      { key: 'completed', label: 'Course terminée', completed: statut === 'terminee' },
    ];
    return steps;
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color="#FFD700" />
          <Text style={styles.loadingText}>Chargement des courses...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (selectedCourse) {
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <TouchableOpacity style={styles.backButton} onPress={() => setSelectedCourse(null)}>
            <Text style={styles.backButtonText}>← Retour</Text>
          </TouchableOpacity>

          <View style={styles.trackingHeader}>
            <Text style={styles.trackingTitle}>Suivi de course</Text>
            <Text style={styles.trackingSubtitle}>Course #{selectedCourse.id}</Text>
          </View>

          <View style={styles.statusCard}>
            <View style={[styles.statusBadge, { backgroundColor: getStatusColor(selectedCourse.statut) }]}>
              <Text style={styles.statusBadgeText}>{getStatusText(selectedCourse.statut)}</Text>
            </View>
          </View>

          <View style={styles.stepsContainer}>
            <Text style={styles.stepsTitle}>Progression</Text>
            {getStatusSteps(selectedCourse.statut).map((step, index) => (
              <View key={step.key} style={styles.stepItem}>
                <View style={styles.stepLineContainer}>
                  <View style={[
                    styles.stepDot, 
                    step.completed ? styles.stepDotCompleted : styles.stepDotPending
                  ]}>
                    {step.completed && <Text style={styles.stepDotIcon}>✓</Text>}
                  </View>
                  {index < getStatusSteps(selectedCourse.statut).length - 1 && (
                    <View style={[
                      styles.stepLine,
                      step.completed ? styles.stepLineCompleted : styles.stepLinePending
                    ]} />
                  )}
                </View>
                <Text style={[
                  styles.stepLabel,
                  step.completed ? styles.stepLabelCompleted : styles.stepLabelPending
                ]}>
                  {step.label}
                </Text>
              </View>
            ))}
          </View>

          <View style={styles.routeCard}>
            <Text style={styles.routeTitle}>Itinéraire</Text>
            <View style={styles.routePoint}>
              <Text style={styles.routeIcon}>🟢</Text>
              <Text style={styles.routeText}>{selectedCourse.depart}</Text>
            </View>
            <View style={styles.routeArrow}>
              <Text style={styles.arrowText}>↓</Text>
            </View>
            <View style={styles.routePoint}>
              <Text style={styles.routeIcon}>🔴</Text>
              <Text style={styles.routeText}>{selectedCourse.arrivee}</Text>
            </View>
          </View>

          <View style={styles.priceCard}>
            <Text style={styles.priceLabel}>Prix de la course</Text>
            <Text style={styles.priceValue}>{Number(selectedCourse.prix).toLocaleString('fr-FR')} FCFA</Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>📍 Mes Courses</Text>
          <Text style={styles.subtitle}>Suivez vos courses en temps réel</Text>
        </View>

        {error && (
          <TouchableOpacity style={styles.errorCard} onPress={refreshCourses}>
            <Text style={styles.errorText}>Connexion à l’API impossible. Appuyez pour réessayer.</Text>
          </TouchableOpacity>
        )}

        {courses.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>🚕</Text>
            <Text style={styles.emptyText}>Aucune course</Text>
            <Text style={styles.emptySubtext}>Commandez votre première course pour commencer</Text>
          </View>
        ) : (
          courses.map((course) => (
            <TouchableOpacity 
              key={course.id}
              style={styles.courseCard}
              onPress={() => setSelectedCourse(course)}
            >
              <View style={styles.courseHeader}>
                <Text style={styles.courseId}>Course #{course.id}</Text>
                <View style={[styles.statusBadge, { backgroundColor: getStatusColor(course.statut) }]}>
                  <Text style={styles.statusBadgeText}>{getStatusText(course.statut)}</Text>
                </View>
              </View>
              
              <View style={styles.routeInfo}>
                <Text style={styles.routeText}>{course.depart}</Text>
                <Text style={styles.arrowText}>→</Text>
                <Text style={styles.routeText}>{course.arrivee}</Text>
              </View>

              <View style={styles.courseFooter}>
                <Text style={styles.priceText}>{Number(course.prix).toLocaleString('fr-FR')} FCFA</Text>
                <Text style={styles.tapText}>Appuyez pour suivre →</Text>
              </View>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 15,
    fontSize: 16,
    color: '#666',
  },
  scrollContent: {
    padding: 20,
  },
  backButton: {
    marginBottom: 15,
  },
  backButtonText: {
    fontSize: 16,
    color: '#FFD700',
    fontWeight: 'bold',
  },
  header: {
    marginBottom: 25,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  trackingHeader: {
    marginBottom: 20,
  },
  trackingTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
  },
  trackingSubtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 5,
  },
  statusCard: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  statusBadge: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  statusBadgeText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  stepsContainer: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  stepsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  stepLineContainer: {
    alignItems: 'center',
    marginRight: 15,
  },
  stepDot: {
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepDotCompleted: {
    backgroundColor: '#4CAF50',
  },
  stepDotPending: {
    backgroundColor: '#ddd',
  },
  stepDotIcon: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  stepLine: {
    width: 2,
    height: 30,
    marginTop: 5,
  },
  stepLineCompleted: {
    backgroundColor: '#4CAF50',
  },
  stepLinePending: {
    backgroundColor: '#ddd',
  },
  stepLabel: {
    fontSize: 14,
  },
  stepLabelCompleted: {
    color: '#333',
    fontWeight: '600',
  },
  stepLabelPending: {
    color: '#999',
  },
  routeCard: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  routeTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  routePoint: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  routeIcon: {
    fontSize: 20,
    marginRight: 10,
  },
  routeText: {
    fontSize: 15,
    color: '#333',
    flex: 1,
  },
  routeArrow: {
    alignItems: 'center',
    marginLeft: 30,
  },
  arrowText: {
    fontSize: 14,
    color: '#999',
  },
  priceCard: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  priceLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  priceValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFD700',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyIcon: {
    fontSize: 60,
    marginBottom: 15,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#999',
    marginBottom: 5,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#ccc',
    textAlign: 'center',
  },
  courseCard: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  courseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  courseId: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#666',
  },
  routeInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  courseFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  priceText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFD700',
  },
  tapText: {
    fontSize: 12,
    color: '#999',
  },
  errorCard: {
    backgroundColor: '#FDECEA',
    borderRadius: 10,
    padding: 14,
    marginBottom: 15,
  },
  errorText: {
    color: '#B3261E',
    textAlign: 'center',
  },
});
