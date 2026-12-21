import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/theme';

export default function TabBar({ activeTab, onChangeTab }) {
  return (
    <View style={styles.tabBar}>
      <TouchableOpacity style={styles.tabItem} onPress={() => onChangeTab('timer')}>
        <Ionicons
          name={activeTab === 'timer' ? 'timer' : 'timer-outline'}
          size={24}
          color={activeTab === 'timer' ? COLORS.focus : COLORS.textMuted}
        />
        <Text style={[styles.tabLabel, activeTab === 'timer' && styles.tabLabelActive]}>
          Timer
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.tabItem} onPress={() => onChangeTab('tasks')}>
        <Ionicons
          name={activeTab === 'tasks' ? 'checkbox' : 'checkbox-outline'}
          size={24}
          color={activeTab === 'tasks' ? COLORS.focus : COLORS.textMuted}
        />
        <Text style={[styles.tabLabel, activeTab === 'tasks' && styles.tabLabelActive]}>
          Tasks
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingVertical: 10,
    paddingBottom: Platform.OS === 'ios' ? 24 : 10,
  },
  tabItem: { flex: 1, alignItems: 'center', gap: 4 },
  tabLabel: { fontSize: 12, color: COLORS.textMuted, fontWeight: '500' },
  tabLabelActive: { color: COLORS.focus, fontWeight: '700' },
});