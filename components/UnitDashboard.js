import React, { useEffect, useState, useMemo } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { collection, query, where, onSnapshot, doc, updateDoc, writeBatch } from 'firebase/firestore';
import { db } from '../firebaseConfig';
import DraggableFlatList from 'react-native-draggable-flatlist';
import RoomCard from './RoomCard';
import LegendBar from './LegendBar';

export default function UnitDashboard({ route }) {
  const { unit } = route.params;
  const [rooms, setRooms] = useState([]);
  const [activeFilters, setActiveFilters] = useState([]);

  useEffect(() => {
    const q = query(collection(db, 'rooms'), where('unit', '==', unit.id));
    const unsub = onSnapshot(q, (snapshot) => {
      const arr = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
      arr.sort((a,b)=> (a.order || Number(a.roomNumber)) - (b.order || Number(b.roomNumber)));
      setRooms(arr);
    });
    return () => unsub();
  }, [unit]);

  const onDragEnd = async ({ data }) => {
    setRooms(data); // Update local state immediately for responsiveness

    const batch = writeBatch(db);
    data.forEach((room, index) => {
      const roomRef = doc(db, 'rooms', room.id);
      batch.update(roomRef, { order: index }); // Update order field
    });
    await batch.commit();
  };

  const filteredRooms = useMemo(() => {
    if (activeFilters.length === 0) return rooms;
    return rooms.filter(room =>
      activeFilters.some(statusKey => !!room[statusKey])
    );
  }, [rooms, activeFilters]);

  function toggleFilter(key) {
    setActiveFilters(prev => 
      prev.includes(key)
        ? prev.filter(k => k !== key)
        : [...prev, key]
    );
  }

  const ListHeader = () => (
    <>
      <Text style={{ color: 'white', fontSize: 18, marginBottom: 12 }}>{unit.name}</Text>
      <LegendBar activeFilters={activeFilters} onToggle={toggleFilter} />
      {activeFilters.length > 0 && (
        <TouchableOpacity
          onPress={() => setActiveFilters([])}
          style={{
            backgroundColor: '#334155',
            paddingVertical: 6,
            paddingHorizontal: 12,
            borderRadius: 20,
            alignSelf: 'flex-start',
            marginBottom: 12,
          }}
        >
          <Text style={{ color: '#60a5fa', fontWeight: '700' }}>Clear Filters</Text>
        </TouchableOpacity>
      )}
    </>
  );

  return (
    <View style={{ flex: 1, padding: 12, backgroundColor: '#0f172a' }}>
      <DraggableFlatList
        data={filteredRooms}
        keyExtractor={(item) => item.id}
        numColumns={3}
        onDragEnd={onDragEnd}
        renderItem={({ item, drag, isActive }) => (
          <TouchableOpacity
            onLongPress={drag}
            disabled={isActive}
            style={{
              width: '30%',
              marginBottom: 12,
              opacity: isActive ? 0.5 : 1,
            }}
          >
            <RoomCard room={item} />
          </TouchableOpacity>
        )}
        ListHeaderComponent={ListHeader}
        stickyHeaderIndices={[0]}
        ListEmptyComponent={
          <Text style={{ color: '#94a3b8', textAlign: 'center', marginTop: 20 }}>
            No rooms match the selected filters.
          </Text>
        }
      />
    </View>
  );
}
