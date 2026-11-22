import { useState } from 'react';
import { View, TextInput, Button, Alert, StyleSheet } from 'react-native';
import { creerCourse } from './api';
import DriverScreen from './DriverScreen';

export default function App() {
  const [ecran, setEcran] = useState('client'); // 'client' ou 'chauffeur'
  const [depart, setDepart] = useState('');
  const [arrivee, setArrivee] = useState('');

  const handleCommander = async () => {
    if(!depart || !arrivee) {
      Alert.alert("Erreur", "Remplis les 2 adresses");
      return;
    }
    try {
      const course = await creerCourse(depart, arrivee, 1500);
      Alert.alert("Course créée !", `ID: ${course.id} - Statut: ${course.statut}`);
      setDepart('');
      setArrivee('');
    } catch (e) {
      Alert.alert("Erreur", "Vérifie que Django tourne et que l'IP est bonne");
    }
  }

  // --- Écran chauffeur ---
  if (ecran === 'chauffeur') {
    return (
      <View style={{flex: 1}}>
        <View style={{padding: 10}}>
          <Button title="⬅ Retour écran client" onPress={() => setEcran('client')} />
        </View>
        <DriverScreen />
      </View>
    );
  }

  // --- Écran client (par défaut) ---
  return (
    <View style={styles.container}>
      <TextInput 
        placeholder="Adresse de départ" 
        value={depart} 
        onChangeText={setDepart}
        style={styles.input}
      />
      <TextInput 
        placeholder="Adresse d'arrivée" 
        value={arrivee} 
        onChangeText={setArrivee}
        style={styles.input}
      />
      <Button title="Commander Zoodo" onPress={handleCommander} color="#FFD700" />

      <View style={{marginTop: 30}}>
        <Button title="Voir écran chauffeur" onPress={() => setEcran('chauffeur')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, padding: 20, justifyContent: 'center'},
  input: {borderWidth:1, marginBottom:10, padding:10, borderRadius: 5}
});