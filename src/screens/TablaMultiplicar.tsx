import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Keyboard } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function TablaMultiplicar() {
  const [numero, setNumero] = useState('');
  const [tabla, setTabla] = useState<{factor: number; resultado: number}[]>([]);
  const [error, setError] = useState('');

  const generar = () => {
    Keyboard.dismiss();
    const n = parseInt(numero, 10);
    if (isNaN(n)) { setError('Ingresa un número válido.'); setTabla([]); return; }
    setError('');
    const items = [];
    for (let i = 1; i <= 14; i++) items.push({ factor: i, resultado: n * i });
    setTabla(items);
  };

  const limpiar = () => { setNumero(''); setTabla([]); setError(''); };

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.card}>
          <Text style={styles.label}>Número</Text>
          <TextInput style={styles.input} value={numero} onChangeText={setNumero} keyboardType="numeric" placeholder="Ej. 7" placeholderTextColor="#bbb" maxLength={6} />
          {error ? <Text style={styles.error}>{error}</Text> : null}
          <View style={styles.btnRow}>
            <TouchableOpacity style={styles.btnSecondary} onPress={limpiar}>
              <Text style={styles.btnSecondaryText}>Limpiar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btnPrimary} onPress={generar}>
              <Text style={styles.btnPrimaryText}>Generar tabla ✖️</Text>
            </TouchableOpacity>
          </View>
        </View>
        {tabla.length > 0 && (
          <>
            <View style={styles.tablaHeader}>
              <Text style={styles.tablaHeaderText}>Tabla del {numero}</Text>
            </View>
            {tabla.map((item, index) => (
              <View key={item.factor} style={[styles.cell, index % 2 === 0 ? styles.cellEven : styles.cellOdd]}>
                <Text style={styles.cellExpr}>{numero} × {item.factor}</Text>
                <Text style={styles.cellEq}>=</Text>
                <Text style={styles.cellResult}>{item.resultado}</Text>
              </View>
            ))}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F4F6FA' },
  container: { padding: 20 },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 20, elevation: 3, marginBottom: 16 },
  label: { fontSize: 13, color: '#555', fontWeight: '600', marginBottom: 8 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 10, paddingHorizontal: 14, paddingVertical: 12, fontSize: 22, color: '#1A1A2E', backgroundColor: '#FAFAFA', textAlign: 'center', letterSpacing: 2 },
  error: { color: '#C62828', fontSize: 12, marginTop: 6, textAlign: 'center' },
  btnRow: { flexDirection: 'row', gap: 10, marginTop: 16 },
  btnPrimary: { flex: 2, backgroundColor: '#1565C0', borderRadius: 10, paddingVertical: 13, alignItems: 'center' },
  btnPrimaryText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  btnSecondary: { flex: 1, borderWidth: 1.5, borderColor: '#1565C0', borderRadius: 10, paddingVertical: 13, alignItems: 'center' },
  btnSecondaryText: { color: '#1565C0', fontWeight: '600', fontSize: 15 },
  tablaHeader: { backgroundColor: '#1565C0', borderRadius: 12, padding: 12, alignItems: 'center', marginBottom: 10 },
  tablaHeaderText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  cell: { borderRadius: 10, padding: 12, flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  cellEven: { backgroundColor: '#E3F2FD' },
  cellOdd: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#e8e8e8' },
  cellExpr: { fontSize: 14, color: '#444', flex: 1 },
  cellEq: { fontSize: 14, color: '#999', marginHorizontal: 6 },
  cellResult: { fontSize: 16, fontWeight: '700', color: '#1565C0' },
});