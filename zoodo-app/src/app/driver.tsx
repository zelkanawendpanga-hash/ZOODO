import { useEffect, useState, useCallback } from 'react';
import { View, Text, FlatList, Alert, StyleSheet, TouchableOpacity, RefreshControl, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getChauffeurs, getCourses as fetchCourses, updateCourse, type Course } from '../../api';

export default function DriverScreen() {
  const [chauffeurId, setChauffeurId] = useState<string | null>(null);
  const [inputId, setInputId] = useState('');
  const [proposees, setProposees] = useState<Course[]>([]);
  const [mesCourses, setMesCourses] = useState<Course[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [activeTab, setActiveTab] = useState<'proposees' | 'encours'>('proposees');
  const [error, setError] = useState(false);
  const [updatingCourseId, setUpdatingCourseId] = useState<number | null>(null);

  const enregistrerChauffeur = async () => {
    const id = Number(inputId.trim());
    if (!Number.isInteger(id) || id <= 0) {
      Alert.alert('Identifiant invalide', 'Entrez un numéro de chauffeur valide.');
      return;
    }

    try {
      const chauffeurs = await getChauffeurs();
      if (!chauffeurs.some((chauffeur) => chauffeur.id === id)) {
        Alert.alert('Chauffeur introuvable', 'Cet identifiant ne correspond à aucun chauffeur.');
        return;
      }
      setChauffeurId(String(id));
    } catch {
      Alert.alert('Erreur', 'Impossible de vérifier le chauffeur. Vérifiez la connexion à l’API.');
    }
  };

  const getCourses = useCallback(async () => {
    if (!chauffeurId) return;
    try {
      const courses = await fetchCourses();
      const id = Number(chauffeurId);
      setProposees(courses.filter((course) => course.statut === 'en_attente' && course.chauffeur === null));
      setMesCourses(courses.filter(
        (course) => course.chauffeur === id && (course.statut === 'acceptee' || course.statut === 'en_cours'),
      ));
      setError(false);
    } catch {
      setError(true);
    }
  }, [chauffeurId]);

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      await getCourses();
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    if (!chauffeurId) return;
    getCourses();
    const interval = setInterval(getCourses, 5000);
    return () => clearInterval(interval);
  }, [chauffeurId, getCourses]);

  const modifierCourse = async (
    id: number,
    updates: Partial<Pick<Course, 'statut' | 'chauffeur'>>,
    confirmation: string,
  ) => {
    setUpdatingCourseId(id);
    try {
      await updateCourse(id, updates);
      await getCourses();
      Alert.alert('Mise à jour effectuée', confirmation);
    } catch {
      Alert.alert('Erreur', 'Impossible de mettre à jour la course.');
    } finally {
      setUpdatingCourseId(null);
    }
  };

  if (!chauffeurId) {
    return (
      <SafeAreaView style={styles.loginContainer}>
        <Text style={styles.loginTitle}>Espace Chauffeur</Text>
        <Text style={styles.loginSubtitle}>Entrez votre identifiant chauffeur</Text>
        <TextInput
          style={styles.loginInput}
          value={inputId}
          onChangeText={setInputId}
          keyboardType="numeric"
          placeholder="Ex : 1"
        />
        <TouchableOpacity style={styles.loginButton} onPress={enregistrerChauffeur}>
          <Text style={styles.loginButtonText}>Connexion</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const data = activeTab === 'proposees' ? proposees : mesCourses;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🚗 Espace Chauffeur #{chauffeurId}</Text>
      </View>

      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'proposees' && styles.activeTab]}
          onPress={() => setActiveTab('proposees')}>
          <Text style={[styles.tabText, activeTab === 'proposees' && styles.activeTabText]}>
            À accepter ({proposees.length})
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'encours' && styles.activeTab]}
          onPress={() => setActiveTab('encours')}>
          <Text style={[styles.tabText, activeTab === 'encours' && styles.activeTabText]}>
            Mes courses ({mesCourses.length})
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={data}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={[styles.listContent, error && styles.listWithError]}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        ListHeaderComponent={error ? (
          <TouchableOpacity style={styles.errorCard} onPress={getCourses}>
            <Text style={styles.errorText}>Connexion à l’API impossible. Appuyez pour réessayer.</Text>
          </TouchableOpacity>
        ) : null}
        renderItem={({ item }) => (
          <View style={styles.courseItem}>
            <Text style={styles.courseId}>Course #{item.id}</Text>
            <Text style={styles.routeText}>Client : {item.client_nom}</Text>
            <Text style={styles.routeText}>🟢 {item.depart}</Text>
            <Text style={styles.routeText}>🔴 {item.arrivee}</Text>
            <Text style={styles.priceValue}>{Number(item.prix).toLocaleString('fr-FR')} FCFA</Text>

            {activeTab === 'proposees' ? (
              <TouchableOpacity
                style={styles.acceptButton}
                disabled={updatingCourseId === item.id}
                onPress={() => modifierCourse(
                  item.id,
                  { chauffeur: Number(chauffeurId), statut: 'acceptee' },
                  'La course vous est attribuée.',
                )}>
                <Text style={styles.acceptButtonText}>
                  {updatingCourseId === item.id ? 'Mise à jour...' : 'Accepter la course'}
                </Text>
              </TouchableOpacity>
            ) : item.statut === 'acceptee' ? (
              <TouchableOpacity
                style={styles.acceptButton}
                disabled={updatingCourseId === item.id}
                onPress={() => modifierCourse(item.id, { statut: 'en_cours' }, 'La course a démarré.')}>
                <Text style={styles.acceptButtonText}>
                  {updatingCourseId === item.id ? 'Mise à jour...' : 'Démarrer la course'}
                </Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                style={styles.completeButton}
                disabled={updatingCourseId === item.id}
                onPress={() => modifierCourse(item.id, { statut: 'terminee' }, 'Merci pour votre service.')}>
                <Text style={styles.completeButtonText}>
                  {updatingCourseId === item.id ? 'Mise à jour...' : 'Terminer la course'}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Aucune course pour l'instant</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  loginContainer: { flex: 1, justifyContent: 'center', padding: 30, backgroundColor: '#FFD700' },
  loginTitle: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginBottom: 10 },
  loginSubtitle: { fontSize: 14, textAlign: 'center', marginBottom: 20 },
  loginInput: { backgroundColor: '#fff', borderRadius: 10, padding: 15, fontSize: 18, textAlign: 'center', marginBottom: 15 },
  loginButton: { backgroundColor: '#000', borderRadius: 10, padding: 15, alignItems: 'center' },
  loginButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  header: { backgroundColor: '#FFD700', padding: 20, paddingTop: 40 },
  title: { fontSize: 22, fontWeight: 'bold', color: '#000' },
  tabs: { flexDirection: 'row', backgroundColor: '#fff', margin: 15, borderRadius: 10, padding: 5, elevation: 3 },
  tab: { flex: 1, padding: 12, borderRadius: 8, alignItems: 'center' },
  activeTab: { backgroundColor: '#FFD700' },
  tabText: { fontSize: 14, fontWeight: '600', color: '#666' },
  activeTabText: { color: '#000' },
  listContent: { padding: 15 },
  courseItem: { backgroundColor: '#fff', borderRadius: 15, padding: 15, marginBottom: 15, elevation: 3 },
  courseId: { fontSize: 12, fontWeight: 'bold', color: '#666', marginBottom: 8 },
  routeText: { fontSize: 15, color: '#333', marginBottom: 4 },
  priceValue: { fontSize: 20, fontWeight: 'bold', color: '#FFD700', marginVertical: 8 },
  acceptButton: { backgroundColor: '#4CAF50', padding: 14, borderRadius: 10, alignItems: 'center', marginTop: 10 },
  acceptButtonText: { color: '#fff', fontWeight: 'bold' },
  completeButton: { backgroundColor: '#FF9800', padding: 14, borderRadius: 10, alignItems: 'center', marginTop: 10 },
  completeButtonText: { color: '#fff', fontWeight: 'bold' },
  emptyContainer: { alignItems: 'center', paddingVertical: 60 },
  emptyText: { fontSize: 16, color: '#999' },
  listWithError: { flexGrow: 1 },
  errorCard: { backgroundColor: '#FDECEA', borderRadius: 10, padding: 14, marginBottom: 15 },
  errorText: { color: '#B3261E', textAlign: 'center' },
});