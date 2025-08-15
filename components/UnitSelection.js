import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, FlatList } from 'react-native';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebaseConfig';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

export default function UnitSelection({ navigation }) {
  const [units, setUnits] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const snap = await getDocs(collection(db, 'units'));
        const list = snap.docs.map(d => ({ id: d.id, ...d.data() }));
        if (list.length === 0) {
          setUnits([
            { id: 'surgical-unit', name: 'Surgical Unit', rooms: '101-140' },
            { id: 'recovery-unit', name: 'One Day Surgery Lowder', rooms: '201-223' },
            { id: 'benjamin-russell-ods', name: 'One Day Surgery Benjamin Russell', rooms: '1-40' }
          ]);
        } else setUnits(list);
      } catch (e) {
        console.log(e.message);
      }
    })();
  }, []);

  return (
    <View style={{ flex: 1, padding: 16, backgroundColor: '#0f172a' }}>
      <Text style={{ color: 'white', fontSize: 20, marginBottom: 12 }}>Select Unit</Text>
      <FlatList
        data={units}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => navigation.navigate('Dashboard', { unit: item })}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              padding: 18,
              marginBottom: 12,
              borderRadius: 12,
              backgroundColor: '#1e293b'
            }}
          >
            <Icon name="hospital-building" size={24} color="#60a5fa" style={{ marginRight: 12 }} />
            <View>
              <Text style={{ color: 'white', fontSize: 18 }}>{item.name}</Text>
              <Text style={{ color: '#94a3b8' }}>{item.rooms || ''}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
