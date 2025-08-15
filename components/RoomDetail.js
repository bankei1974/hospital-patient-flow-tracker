import React from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '../firebaseConfig';

const RoomDetail = ({ route, navigation }) => {
  const { room } = route.params;

  const handleSetClean = async () => {
    try {
      const roomRef = doc(db, 'rooms', room.id);
      await updateDoc(roomRef, { status: 'clean' });
      Alert.alert('Success', `Room ${room.roomNumber} set to clean!`);
      navigation.goBack(); // Go back to the previous screen (UnitDashboard)
    } catch (error) {
      console.error('Error updating room status:', error);
      Alert.alert('Error', 'Failed to update room status.');
    }
  };

  return (
    <View style={{ flex: 1, padding: 20, backgroundColor: '#0f172a' }}>
      <Text style={{ color: 'white', fontSize: 24, fontWeight: 'bold', marginBottom: 20 }}>
        Room {room.roomNumber}
      </Text>
      <Text style={{ color: 'white', fontSize: 18, marginBottom: 10 }}>
        Current Status: {room.status ? room.status.charAt(0).toUpperCase() + room.status.slice(1) : 'N/A'}
      </Text>

      <TouchableOpacity
        onPress={handleSetClean}
        style={{
          backgroundColor: '#10b981', // Green color for clean
          padding: 15,
          borderRadius: 10,
          alignItems: 'center',
          marginTop: 20,
        }}
      >
        <Text style={{ color: 'white', fontSize: 18, fontWeight: 'bold' }}>Set to Clean</Text>
      </TouchableOpacity>
    </View>
  );
};

export default RoomDetail;
