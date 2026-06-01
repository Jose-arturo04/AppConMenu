import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Keyboard } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const unidades = ['','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez','once','doce','trece','catorce','quince','dieciséis','diecisiete','dieciocho','diecinueve','veinte'];
const decenas = ['','','veinti','treinta','cuarenta','cincuenta','sesenta','setenta','ochenta','noventa'];
const centenas = ['','ciento','doscientos','trescientos','cuatrocientos','quinientos','seiscientos','setecientos','ochocientos','novecientos'];

function convertir(n: number): string {
  if (n === 1000) return 'mil';
  if (n === 100) return 'cien';
  if (n <= 20) return unidades[n];
  if (n < 30) { const u = n - 20; return u === 0 ? 'veinte' : 'veinti' + unidades[u]; }
  if (n < 100) { const d = Math.floor(n / 10); const u = n % 10; return u === 0 ? decenas[d] : decenas[d] + ' y ' + unidades[u]; }
  const c = Math.floor(n / 100); const resto = n % 100;
  if (resto === 0) return centenas[c];
  return centenas[c] + ' ' + convertir(resto);
}

function numeroALetras(n: number): string {
  const r = convertir(n);
  return r.charAt(0).toUpperCase() + r.slice(1);
}

export default function TraductorNumeros() {
  const [valor, setValor] = useState('');
  const [letras, setLetras] = useState('');
  const [error, setError] = useState('');

  const traducir = () => {
    Keyboard.dismiss();
    const n = parseInt(valor, 10);
    if (isNaN(n) || n < 1 || n > 1000) { setError('Ingresa un número entre 1 y 1000.'); setLetras(''); return; }
    setError(''); setLetras(numeroALetras(n));
  };

  const limpiar = () => { setValor(''); setLetras(''); setError(''); };

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.card}>
          <Text style={styles.label}>Número (1 – 1000)</Text>
          <TextInput style={styles.input} value={valor} onChangeText={setValor} keyboardType="numeric" placeholder="Ej. 347" placeholderTextColor="#bbb" maxLength={4} />
          {error ? <Text style={styles.error}>{error}</Text> : null}
          <View style={styles.btnRow}>
            <TouchableOpacity style={styles.btnSecondary} onPress={limpiar}>
              <Text style={styles.btnSecondaryText}>Limpiar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btnPrimary} onPress={traducir}>
              <Text style={styles.btnPrimaryText}>Traducir 🔤</Text>
            </TouchableOpacity>
          </View>
        </View>
        {letras ? (
          <View style={styles.resultCard}>
            <Text style={styles.resultLabel}>El número {valor} en letras es:</Text>
            <Text style={styles.resultValue}>{letras}</Text>
          </View>
        ) : null}
        <View style={styles.examplesCard}>
          <Text style={styles.examplesTitle}>Ejemplos rápidos</Text>
          {[15, 21, 100, 500, 999, 1000].map(n => (
            <TouchableOpacity key={n} style={styles.exampleRow} onPress={() => { setValor(String(n)); setLetras(numeroALetras(n)); setError(''); }}>
              <Text style={styles.exampleNum}>{n}</Text>
              <Text style={styles.exampleLetras}>{numeroALetras(n)}</Text>
            </TouchableOpacity>
          ))}
        </View>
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
  resultCard: { backgroundColor: '#1565C0', borderRadius: 16, padding: 20, alignItems: 'center', marginBottom: 16 },
  resultLabel: { color: 'rgba(255,255,255,0.75)', fontSize: 13, marginBottom: 8 },
  resultValue: { color: '#fff', fontSize: 22, fontWeight: '700', textAlign: 'center', lineHeight: 30 },
  examplesCard: { backgroundColor: '#fff', borderRadius: 16, padding: 16, elevation: 2 },
  examplesTitle: { fontSize: 13, fontWeight: '700', color: '#888', marginBottom: 10 },
  exampleRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 9, borderBottomWidth: 0.5, borderBottomColor: '#f0f0f0' },
  exampleNum: { width: 50, fontSize: 15, fontWeight: '700', color: '#1565C0' },
  exampleLetras: { fontSize: 14, color: '#444', flex: 1 },
});