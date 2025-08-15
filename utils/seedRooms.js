import { collection, addDoc, getDocs, query, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../firebaseConfig';

const seedRooms = async () => {
  // Clear existing rooms
  const q = query(collection(db, 'rooms'));
  const querySnapshot = await getDocs(q);
  const deletePromises = [];
  querySnapshot.forEach((document) => {
    deletePromises.push(deleteDoc(doc(db, 'rooms', document.id)));
  });
  await Promise.all(deletePromises);
  console.log('Existing rooms cleared.');

  const rooms = [
    { id: 'br_room1', name: '1', unit: 'benjamin-russell-ods', status: 'available' },
    { id: 'br_room2', name: '2', unit: 'benjamin-russell-ods', status: 'available' },
    { id: 'br_room3', name: '3', unit: 'benjamin-russell-ods', status: 'available' },
    { id: 'br_room4', name: '4', unit: 'benjamin-russell-ods', status: 'available' },
    { id: 'br_room5', name: '5', unit: 'benjamin-russell-ods', status: 'available' },
    { id: 'br_room6', name: '6', unit: 'benjamin-russell-ods', status: 'available' },
    { id: 'br_room7', name: '7', unit: 'benjamin-russell-ods', status: 'available' },
    { id: 'br_room8', name: '8', unit: 'benjamin-russell-ods', status: 'available' },
    { id: 'br_room9', name: '9', unit: 'benjamin-russell-ods', status: 'available' },
    { id: 'br_room10', name: '10', unit: 'benjamin-russell-ods', status: 'available' },
    { id: 'br_room11', name: '11', unit: 'benjamin-russell-ods', status: 'available' },
    { id: 'br_room12', name: '12', unit: 'benjamin-russell-ods', status: 'available' },
    { id: 'br_room13', name: '13', unit: 'benjamin-russell-ods', status: 'available' },
    { id: 'br_room14', name: '14', unit: 'benjamin-russell-ods', status: 'available' },
    { id: 'br_room15', name: '15', unit: 'benjamin-russell-ods', status: 'available' },
    { id: 'br_room16', name: '16', unit: 'benjamin-russell-ods', status: 'available' },
    { id: 'br_room17', name: '17', unit: 'benjamin-russell-ods', status: 'available' },
    { id: 'br_room18', name: '18', unit: 'benjamin-russell-ods', status: 'available' },
    { id: 'br_room19', name: '19', unit: 'benjamin-russell-ods', status: 'available' },
    { id: 'br_room20', name: '20', unit: 'benjamin-russell-ods', status: 'available' },
    { id: 'br_room21', name: '21', unit: 'benjamin-russell-ods', status: 'available' },
    { id: 'br_room22', name: '22', unit: 'benjamin-russell-ods', status: 'available' },
    { id: 'br_room23', name: '23', unit: 'benjamin-russell-ods', status: 'available' },
    { id: 'br_room24', name: '24', unit: 'benjamin-russell-ods', status: 'available' },
    { id: 'br_room25', name: '25', unit: 'benjamin-russell-ods', status: 'available' },
    { id: 'br_room26', name: '26', unit: 'benjamin-russell-ods', status: 'available' },
    { id: 'br_room27', name: '27', unit: 'benjamin-russell-ods', status: 'available' },
    { id: 'br_room28', name: '28', unit: 'benjamin-russell-ods', status: 'available' },
    { id: 'br_room29', name: '29', unit: 'benjamin-russell-ods', status: 'available' },
    { id: 'br_room30', name: '30', unit: 'benjamin-russell-ods', status: 'available' },
    { id: 'br_room31', name: '31', unit: 'benjamin-russell-ods', status: 'available' },
    { id: 'br_room32', name: '32', unit: 'benjamin-russell-ods', status: 'available' },
    { id: 'br_room33', name: '33', unit: 'benjamin-russell-ods', status: 'available' },
    { id: 'br_room34', name: '34', unit: 'benjamin-russell-ods', status: 'available' },
    { id: 'br_room35', name: '35', unit: 'benjamin-russell-ods', status: 'available' },
    { id: 'br_room36', name: '36', unit: 'benjamin-russell-ods', status: 'available' },
    { id: 'br_room37', name: '37', unit: 'benjamin-russell-ods', status: 'available' },
    { id: 'br_room38', name: '38', unit: 'benjamin-russell-ods', status: 'available' },
    { id: 'br_room39', name: '39', unit: 'benjamin-russell-ods', status: 'available' },
    { id: 'br_room40', name: '40', unit: 'benjamin-russell-ods', status: 'available' },
  ];

  try {
    for (const room of rooms) {
      await addDoc(collection(db, 'rooms'), room);
    }
    console.log('Rooms seeded successfully!');
  } catch (e) {
    console.error('Error seeding rooms: ', e);
  }
};

export default seedRooms;
