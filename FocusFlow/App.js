import React, { useState, useEffect } from 'react';
import { StyleSheet, View, SafeAreaView, StatusBar, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { FOCUS_TIME, BREAK_TIME, COLORS } from './constants/theme';
import Header from './components/Header';
import TimerScreen from './components/TimerScreen';
import TaskScreen from './components/TaskScreen';
import TabBar from './components/TabBar';

export default function App() {
  const [activeTab, setActiveTab] = useState('timer');

  // Timer states
  const [mode, setMode] = useState('focus');
  const [secondsLeft, setSecondsLeft] = useState(FOCUS_TIME);
  const [isRunning, setIsRunning] = useState(false);
  const [sessionsCompleted, setSessionsCompleted] = useState(0);

  // Task states
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const savedTasks = await AsyncStorage.getItem('@focusflow_tasks');
        const savedSessions = await AsyncStorage.getItem('@focusflow_sessions');
        if (savedTasks) setTasks(JSON.parse(savedTasks));
        if (savedSessions) setSessionsCompleted(parseInt(savedSessions, 10));
      } catch (e) {
        console.log('Load error:', e);
      }
    };
    loadData();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem('@focusflow_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    AsyncStorage.setItem('@focusflow_sessions', sessionsCompleted.toString());
  }, [sessionsCompleted]);

  useEffect(() => {
    let interval = null;
    if (isRunning && secondsLeft > 0) {
      interval = setInterval(() => setSecondsLeft((prev) => prev - 1), 1000);
    } else if (isRunning && secondsLeft === 0) {
      setIsRunning(false);
      if (mode === 'focus') {
        setSessionsCompleted((prev) => prev + 1);
        Alert.alert('Hoàn thành!', 'Bạn đã xong 1 phiên tập trung. Nghỉ 5 phút nhé!');
        switchMode('break');
      } else {
        Alert.alert('Hết giờ nghỉ!', 'Sẵn sàng quay lại tập trung chưa?');
        switchMode('focus');
      }
    }
    return () => clearInterval(interval);
  }, [isRunning, secondsLeft, mode]);

  const switchMode = (newMode) => {
    setIsRunning(false);
    setMode(newMode);
    setSecondsLeft(newMode === 'focus' ? FOCUS_TIME : BREAK_TIME);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setSecondsLeft(mode === 'focus' ? FOCUS_TIME : BREAK_TIME);
  };

  const addTask = (title) => {
    setTasks([{ id: Date.now().toString(), title, done: false }, ...tasks]);
  };

  const toggleTask = (id) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const completedTasksCount = tasks.filter((t) => t.done).length;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <Header
        sessionsCompleted={sessionsCompleted}
        completedTasks={completedTasksCount}
        totalTasks={tasks.length}
      />

      <View style={styles.body}>
        {activeTab === 'timer' ? (
          <TimerScreen
            mode={mode}
            secondsLeft={secondsLeft}
            isRunning={isRunning}
            onSwitchMode={switchMode}
            onToggleRun={() => setIsRunning(!isRunning)}
            onReset={resetTimer}
            onFastForward={() => setSecondsLeft(5)}
          />
        ) : (
          <TaskScreen
            tasks={tasks}
            onAddTask={addTask}
            onToggleTask={toggleTask}
            onDeleteTask={deleteTask}
          />
        )}
      </View>

      <TabBar activeTab={activeTab} onChangeTab={setActiveTab} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  body: { flex: 1 },
});