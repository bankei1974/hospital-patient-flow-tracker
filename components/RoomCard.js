import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, Switch } from 'react-native';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '../firebaseConfig';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

export default function RoomCard({ room }) {
  const [open, setOpen] = useState(false);
  const [local, setLocal] = useState(room);

  React.useEffect(()=> setLocal(room), [room]);

  const backgroundColor = 'black';

  async function saveChanges() {
    const rdoc = doc(db, 'rooms', room.id);
    await updateDoc(rdoc, { ...local, updatedAt: Date.now() });
    setOpen(false);
  }

  const statusIcons = [
    local.patientInRoom && <Icon name="bed" size={18} color="#22c55e" key="bed" />,
    local.inSurgery && <Icon name="hospital" size={18} color="#3b82f6" key="surgery" />,
    local.mdaSeen && <Icon name="stethoscope" size={18} color="#f97316" key="mda" />,
    local.crnpSeen && <Icon name="account-check" size={18} color="#8b5cf6" key="crnp" />,
    local.discharged && <Icon name="logout" size={18} color="#6b7280" key="discharged" />
  ];

  return (
    <>
      <TouchableOpacity
        onPress={() => setOpen(true)}
        style={{
          width: '30%',
          padding: 8,
          borderRadius: 8,
          backgroundColor,
          minHeight: 70,
          justifyContent: 'space-between'
        }}
      >
        <Text style={{ color: 'white', fontWeight: '700' }}>{room.roomNumber}</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>{statusIcons}</View>
      </TouchableOpacity>

      <Modal visible={open} animationType="slide" transparent={true}>
        <View style={{ flex:1, justifyContent:'center', alignItems:'center', backgroundColor:'rgba(0,0,0,0.5)' }}>
          <View style={{ width:'92%', backgroundColor:'#0b1220', padding:16, borderRadius:10 }}>
            <Text style={{ color:'white', fontSize:18, marginBottom:8 }}>Room {room.roomNumber}</Text>

            <View style={{ flexDirection:'row', justifyContent:'space-between', alignItems:'center', marginBottom:8 }}>
              <Text style={{ color:'#cbd5e1' }}>Clean</Text>
              <Switch
                value={local.cleanliness === 'clean'}
                onValueChange={(v)=> setLocal(prev => ({ ...prev, cleanliness: v ? 'clean' : 'dirty' }))}
              />
            </View>

            {['patientInRoom','inSurgery','mdaSeen','crnpSeen','discharged'].map((k)=> (
              <View key={k} style={{ flexDirection:'row', justifyContent:'space-between', alignItems:'center', marginBottom:8 }}>
                <Text style={{ color:'#cbd5e1', textTransform:'capitalize' }}>{k.replace(/([A-Z])/g,' $1')}</Text>
                <Switch
                  value={!!local[k]}
                  onValueChange={(v)=> setLocal(prev=> ({ ...prev, [k]: v }))}
                />
              </View>
            ))}

            <View style={{ flexDirection:'row', justifyContent:'flex-end', marginTop:12 }}>
              <TouchableOpacity onPress={()=> setOpen(false)} style={{ padding:10, marginRight:8 }}>
                <Text style={{ color:'#94a3b8' }}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={saveChanges} style={{ padding:10 }}>
                <Text style={{ color:'#60a5fa' }}>Save</Text>
              </TouchableOpacity>
            </View>

          </View>
        </View>
      </Modal>
    </>
  );
}
