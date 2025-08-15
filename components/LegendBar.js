import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const statuses = [
  { key: 'patientInRoom', label: 'Patient in Room', icon: 'bed', color: '#22c55e' },      // green
  { key: 'inSurgery', label: 'In Surgery', icon: 'hospital', color: '#3b82f6' },           // blue
  { key: 'mdaSeen', label: 'MDA Seen', icon: 'stethoscope', color: '#f97316' },            // orange
  { key: 'crnpSeen', label: 'CRNP Seen', icon: 'account-check', color: '#8b5cf6' },        // purple
  { key: 'discharged', label: 'Discharged', icon: 'logout', color: '#6b7280' }             // gray
];

export default function LegendBar({ activeFilters, onToggle }) {
  return (
    <View
      style={{
        flexDirection: 'row',
        backgroundColor: '#1e293b',
        padding: 8,
        borderRadius: 12,
        marginBottom: 12,
        justifyContent: 'space-around',
        flexWrap: 'wrap',
      }}
    >
      {statuses.map(({ key, label, icon, color }) => {
        const isActive = activeFilters.includes(key);
        return (
          <TouchableOpacity
            key={key}
            onPress={() => onToggle(key)}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginHorizontal: 6,
              marginVertical: 4,
              paddingHorizontal: 10,
              paddingVertical: 6,
              borderRadius: 20,
              backgroundColor: isActive ? color : 'transparent',
              borderWidth: 1,
              borderColor: isActive ? color : '#475569',
            }}
            activeOpacity={0.7}
          >
            <Icon name={icon} size={20} color={isActive ? 'white' : color} />
            <Text
              style={{
                marginLeft: 6,
                color: isActive ? 'white' : color,
                fontWeight: isActive ? '700' : '500',
                fontSize: 14,
              }}
            >
              {label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
