import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Keyboard } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Sumadora() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [resultado, setResultado] = useState<string | null>(null);
  const [error, setError] = useState('');

  const sumar = () => {
    Keyboard.dismiss();
    const a = parseFloat(num1);
    const b = parseFloat(num2);
    if (isNaN(a) || isNaN(b)) {
      setError('Por favor ingresa dos números válidos.');
      setResultado(null);
      return;
    }
    setError('');
    setResultado(`${a} + ${b} = ${parseFloat((a + b).toFixed(10))}`);
  };

  const limpiar = () => { setNum1(''); setNum2(''); setResultado(null); setError(''); };

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.card}>
          <Text style={styles.label}>Número 1</Text>
          <TextInput style={styles.input} value={num1} onChangeText={setNum1} keyboardType="numeric" placeholder="Ej. 45" placeholderTextColor="#bbb" />
          <View style={styles.plusRow}>
            <View style={styles.line} />
            <View style={styles.plusCircle}><Text style={styles.plusText}>+</Text></View>
            <View style={styles.line} />
          </View>
          <Text style={styles.label}>Número 2</Text>
          <TextInput style={styles.input} value={num2} onChangeText={setNum2} keyboardType="numeric" placeholder="Ej. 38" placeholderTextColor="#bbb" />
          {error ? <Text style={styles.error}>{error}</Text> : null}
          <View style={styles.btnRow}>
            <TouchableOpacity style={styles.btnSecondary} onPress={limpiar}>
              <Text style={styles.btnSecondaryText}>Limpiar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btnPrimary} onPress={sumar}>
              <Text style={styles.btnPrimaryText}>Calcular ➕</Text>
            </TouchableOpacity>
          </View>
        </View>
        {resultado && (
          <View style={styles.resultCard}>
            <Text style={styles.resultLabel}>Resultado</Text>
            <Text style={styles.resultValue}>{resultado}</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F4F6FA' },
  container: { padding: 20 },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 20, elevation: 3 },
  label: { fontSize: 13, color: '#555', fontWeight: '600', marginBottom: 6 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 10, paddingHorizontal: 14, paddingVertical: 12, fontSize: 16, color: '#1A1A2E', backgroundColor: '#FAFAFA', marginBottom: 4 },
  plusRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 14 },
  line: { flex: 1, height: 1, backgroundColor: '#eee' },
  plusCircle: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#E3F2FD', alignItems: 'center', justifyContent: 'center', marginHorizontal: 12 },
  plusText: { fontSize: 20, color: '#1565C0', fontWeight: '700' },
  error: { color: '#C62828', fontSize: 12, marginTop: 6 },
  btnRow: { flexDirection: 'row', gap: 10, marginTop: 18 },
  btnPrimary: { flex: 2, backgroundColor: '#1565C0', borderRadius: 10, paddingVertical: 13, alignItems: 'center' },
  btnPrimaryText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  btnSecondary: { flex: 1, borderWidth: 1.5, borderColor: '#1565C0', borderRadius: 10, paddingVertical: 13, alignItems: 'center' },
  btnSecondaryText: { color: '#1565C0', fontWeight: '600', fontSize: 15 },
  resultCard: { marginTop: 20, backgroundColor: '#1565C0', borderRadius: 16, padding: 20, alignItems: 'center' },
  resultLabel: { color: 'rgba(255,255,255,0.7)', fontSize: 13, marginBottom: 6 },
  resultValue: { color: '#fff', fontSize: 24, fontWeight: '700' },
});