import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/theme';

export default function TaskItem({ item, onToggle, onDelete }) {
  return (
    <View style={styles.taskItem}>
      <TouchableOpacity style={styles.taskLeft} onPress={() => onToggle(item.id)}>
        <Ionicons
          name={item.done ? 'checkmark-circle' : 'ellipse-outline'}
          size={24}
          color={item.done ? COLORS.break : COLORS.textLight}
        />
        <Text style={[styles.taskTitle, item.done && styles.taskTitleDone]}>
          {item.title}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => onDelete(item.id)}>
        <Ionicons name="trash-outline" size={22} color={COLORS.danger} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.surface,
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  taskLeft: { flexDirection: 'row', alignItems: 'center', flex: 1, gap: 12 },
  taskTitle: { fontSize: 15, color: '#1F2937', flex: 1 },
  taskTitleDone: { textDecorationLine: 'line-through', color: COLORS.textLight },
});