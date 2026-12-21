import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/theme';

export default function TimerScreen({
  mode,
  secondsLeft,
  isRunning,
  onSwitchMode,
  onToggleRun,
  onReset,
  onFastForward,
}) {
  const accentColor = mode === 'focus' ? COLORS.focus : COLORS.break;

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  return (
    <View style={styles.container}>
      {/* Mode Switch */}
      <View style={styles.modeRow}>
        <TouchableOpacity
          style={[styles.modeBtn, mode === 'focus' && { backgroundColor: accentColor }]}
          onPress={() => onSwitchMode('focus')}
        >
          <Text style={[styles.modeText, mode === 'focus' && styles.modeTextActive]}>
            Focus (25m)
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.modeBtn, mode === 'break' && { backgroundColor: accentColor }]}
          onPress={() => onSwitchMode('break')}
        >
          <Text style={[styles.modeText, mode === 'break' && styles.modeTextActive]}>
            Break (5m)
          </Text>
        </TouchableOpacity>
      </View>

      {/* Clock Circle */}
      <View style={[styles.clockCircle, { borderColor: accentColor }]}>
        <Text style={styles.clockText}>{formatTime(secondsLeft)}</Text>
        <Text style={[styles.clockSub, { color: accentColor }]}>
          {mode === 'focus' ? 'Stay Focused' : 'Take a Break'}
        </Text>
      </View>

      {/* Controls */}
      <View style={styles.controlsRow}>
        <TouchableOpacity style={styles.iconBtn} onPress={onReset}>
          <Ionicons name="refresh" size={26} color="#4B5563" />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.playBtn, { backgroundColor: accentColor }]}
          onPress={onToggleRun}
        >
          <Ionicons
            name={isRunning ? 'pause' : 'play'}
            size={34}
            color="#FFF"
            style={!isRunning ? { marginLeft: 4 } : {}}
          />
        </TouchableOpacity>

        <TouchableOpacity style={styles.iconBtn} onPress={onFastForward}>
          <Ionicons name="flash-outline" size={24} color="#4B5563" />
        </TouchableOpacity>
      </View>
      <Text style={styles.demoHint}>Mẹo demo: bấm ⚡ để tua nhanh về 5 giây</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  modeRow: {
    flexDirection: 'row',
    backgroundColor: COLORS.border,
    borderRadius: 24,
    padding: 4,
    marginBottom: 40,
  },
  modeBtn: { paddingVertical: 8, paddingHorizontal: 20, borderRadius: 20 },
  modeText: { fontSize: 14, fontWeight: '600', color: '#4B5563' },
  modeTextActive: { color: '#FFF' },
  clockCircle: {
    width: 240,
    height: 240,
    borderRadius: 120,
    borderWidth: 8,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    marginBottom: 40,
  },
  clockText: { fontSize: 54, fontWeight: '700', color: COLORS.text },
  clockSub: { fontSize: 15, fontWeight: '600', marginTop: 4 },
  controlsRow: { flexDirection: 'row', alignItems: 'center', gap: 24 },
  playBtn: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
  },
  iconBtn: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  demoHint: { marginTop: 24, fontSize: 12, color: COLORS.textLight },
});