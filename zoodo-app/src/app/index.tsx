import { useState } from 'react';
import { View, Text, TextInput, Alert, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { createCourse } from '../../api';

export default function HomeScreen() {
  const [clientNom, setClientNom] = useState('');
  const [depart, setDepart] = useState('');
  const [arrivee, setArrivee] = useState('');
  const [prix, setPrix] = useState('1500');
  const [loading, setLoading] = useState(false);

  const handleCommander = async () => {
    const prixNumber = Number(prix);
    if (!clientNom.trim() || !depart.trim() || !arrivee.trim()) {
      Alert.alert('Informations manquantes', 'Veuillez renseigner votre nom ainsi que les adresses de départ et d’arrivée.');
      return;
    }
    if (!Number.isFinite(prixNumber) || prixNumber <= 0) {
      Alert.alert('Prix invalide', 'Veuillez entrer un prix supérieur à zéro.');
      return;
    }
    
    setLoading(true);
    try {
      const course = await createCourse({
        client_nom: clientNom.trim(),
        depart: depart.trim(),
        arrivee: arrivee.trim(),
        prix: prixNumber,
      });
      Alert.alert('Course créée !', `ID : ${course.id}\nStatut : ${course.statut}\nDe : ${course.depart}\nVers : ${course.arrivee}`);
      setDepart('');
      setArrivee('');
      setPrix('1500');
    } catch {
      Alert.alert('Erreur', 'Impossible de créer la course. Vérifiez que l’API Django est démarrée et que son URL est configurée.');
    } finally {
      setLoading(false);
    };
  }

  const adressesSuggerees = [
    "Ouagadougou, Centre",
    "Ouagadougou, Patte d'Oie",
    "Ouagadougou, Koulouba",
    "Ouagadougou, Zogona",
    "Ouagadougou, Tanghin",
    "Bobo-Dioulasso, Centre",
    "Bobo-Dioulasso, Sarfo",
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>🚕 Zoodo </Text>
          <Text style={styles.subtitle}>Commandez votre course en quelques clics</Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>Votre nom</Text>
          <TextInput
            placeholder="Ex : Awa Ouédraogo"
            value={clientNom}
            onChangeText={setClientNom}
            autoCapitalize="words"
            style={styles.input}
          />

          <Text style={styles.label}>Adresse de départ</Text>
          <TextInput 
            placeholder="Ex: Ouagadougou, Centre" 
            value={depart} 
            onChangeText={setDepart}
            style={styles.input}
          />

          <Text style={styles.label}>Adresse d'arrivée</Text>
          <TextInput 
            placeholder="Ex: Ouagadougou, Patte d'Oie" 
            value={arrivee} 
            onChangeText={setArrivee}
            style={styles.input}
          />

          <Text style={styles.label}>Prix estimé (FCFA)</Text>
          <TextInput 
            placeholder="1500" 
            value={prix}
            onChangeText={setPrix}
            keyboardType="numeric"
            style={styles.input}
          />

          <TouchableOpacity 
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={handleCommander}
            disabled={loading}
          >
            <Text style={styles.buttonText}>
              {loading ? 'Traitement...' : 'Commander Zoodo'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.suggestions}>
          <Text style={styles.suggestionsTitle}>Adresses suggérées:</Text>
          {adressesSuggerees.map((adresse, index) => (
            <TouchableOpacity 
              key={index}
              style={styles.suggestionItem}
              onPress={() => {
                if (!depart) {
                  setDepart(adresse);
                } else {
                  setArrivee(adresse);
                }
              }}
            >
              <Text style={styles.suggestionText}>📍 {adresse}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContent: {
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFD700',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  form: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },
  button: {
    backgroundColor: '#FFD700',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonDisabled: {
    backgroundColor: '#ccc',
  },
  buttonText: {
    color: '#000',
    fontSize: 18,
    fontWeight: 'bold',
  },
  suggestions: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  suggestionsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  suggestionItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  suggestionText: {
    fontSize: 14,
    color: '#555',
  },
});
