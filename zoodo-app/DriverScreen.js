import { useEffect, useState } from 'react';
import { View, Text, FlatList, Button, Alert } from 'react-native';
import axios from 'axios';

const IP_PC = "192.168.100.101"; 
const BASE_URL = `http://${IP_PC}:8000/api`;

export default function DriverScreen() {
  const [courses, setCourses] = useState([]);

  // Récupère les courses en attente
  const getCourses = async () => {
    const res = await axios.get(`${BASE_URL}/courses/`);
    // On filtre seulement les courses en attente
    setCourses(res.data.filter(c => c.statut === 'en_attente'));
  }

  useEffect(() => {
    getCourses();
  }, []);

  const accepterCourse = async (id) => {
    await axios.patch(`${BASE_URL}/courses/${id}/`, {statut: 'en_cours'});
    Alert.alert("Course acceptée !");
    getCourses(); // Recharge la liste
  }

  return (
    <View style={{padding:20}}>
      <Text style={{fontSize:20, fontWeight:'bold'}}>Courses disponibles</Text>
      <FlatList
        data={courses}
        keyExtractor={item => item.id.toString()}
        renderItem={({item}) => (
          <View style={{borderWidth:1, padding:10, marginVertical:5}}>
            <Text>De: {item.adresse_depart}</Text>
            <Text>Vers: {item.adresse_arrivee}</Text>
            <Text>Prix: {item.prix} FCFA</Text>
            <Button title="Accepter" onPress={() => accepterCourse(item.id)} />
          </View>
        )}
      />
    </View>
  );
}