import React from 'react';
import { StyleSheet, Text, View, Platform } from 'react-native';
import { COLORS } from '../constants/theme';

export default function Header({ sessionsCompleted, completedTasks, totalTasks }) {
  return (
    <View style={styles.header}>
      <Text style={styles.brand}>FocusFlow</Text>
      <View style={styles.statsBadge}>
        <Text style={styles.statsText}>
          🔥 {sessionsCompleted} phiên  •  ✅ {completedTasks}/{totalTasks} việc
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? 40 : 16,
    paddingBottom: 14,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brand: { fontSize: 22, fontWeight: '800', color: COLORS.text },
  statsBadge: {
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  statsText: { fontSize: 12, fontWeight: '600', color: '#4338CA' },
});