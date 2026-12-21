import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import TaskItem from './TaskItem';
import { COLORS } from '../constants/theme';

export default function TaskScreen({ tasks, onAddTask, onToggleTask, onDeleteTask }) {
  const [taskInput, setTaskInput] = useState('');

  const handleAdd = () => {
    if (!taskInput.trim()) return;
    onAddTask(taskInput.trim());
    setTaskInput('');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Thêm việc cần làm..."
          value={taskInput}
          onChangeText={setTaskInput}
          onSubmitEditing={handleAdd}
        />
        <TouchableOpacity style={styles.addBtn} onPress={handleAdd}>
          <Ionicons name="add" size={26} color="#FFF" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Chưa có công việc nào. Thêm việc đầu tiên nhé!</Text>
        }
        renderItem={({ item }) => (
          <TaskItem item={item} onToggle={onToggleTask} onDelete={onDeleteTask} />
        )}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  inputRow: { flexDirection: 'row', gap: 10, marginBottom: 18 },
  input: {
    flex: 1,
    backgroundColor: COLORS.surface,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    fontSize: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  addBtn: {
    backgroundColor: COLORS.focus,
    width: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: { textAlign: 'center', color: COLORS.textLight, marginTop: 40, fontSize: 14 },
});