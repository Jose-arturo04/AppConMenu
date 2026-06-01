import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function PaginaInicial() {
  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.card}>
          <Image source={require('../../assets/foto.jpg')} style={styles.photo} />
          <Text style={styles.name}>Jose Arturo Dominguez Suriel</Text>
          <Text style={styles.matricula}>Matrícula: 2023-0249</Text>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>📧 Correo:</Text>
            <Text style={styles.infoValue}>20230249@itla.edu.do</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>🏫 Institución:</Text>
            <Text style={styles.infoValue}>ITLA</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>📚 Carrera:</Text>
            <Text style={styles.infoValue}>Desarrollo de Software</Text>
          </View>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Actividad 3 — Aplicación Móvil</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F4F6FA' },
  container: { padding: 20, alignItems: 'center' },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 24, width: '100%', alignItems: 'center', elevation: 4 },
  photo: { width: 110, height: 110, borderRadius: 55, marginBottom: 16, borderWidth: 3, borderColor: '#1565C0' },
  name: { fontSize: 20, fontWeight: '700', color: '#1A1A2E', textAlign: 'center', marginBottom: 4 },
  matricula: { fontSize: 13, color: '#666', marginBottom: 20 },
  infoRow: { flexDirection: 'row', width: '100%', paddingVertical: 9, borderBottomWidth: 0.5, borderBottomColor: '#eee', flexWrap: 'wrap' },
  infoLabel: { fontSize: 13, color: '#888', width: 120, fontWeight: '500' },
  infoValue: { fontSize: 13, color: '#333', flex: 1 },
  badge: { marginTop: 18, backgroundColor: '#E3F2FD', paddingHorizontal: 16, paddingVertical: 7, borderRadius: 20 },
  badgeText: { fontSize: 12, color: '#1565C0', fontWeight: '600' },
});