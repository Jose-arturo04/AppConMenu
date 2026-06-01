import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { WebView } from 'react-native-webview';
import { SafeAreaView } from 'react-native-safe-area-context';

const YOUTUBE_VIDEO_ID = 'REEMPLAZA_CON_TU_ID';
const videoDisponible = YOUTUBE_VIDEO_ID !== 'REEMPLAZA_CON_TU_ID';
const embedUrl = `https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?rel=0&modestbranding=1`;

export default function Experiencia() {
  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Video de Experiencia</Text>
          <Text style={styles.sectionSub}>Explicación de mi experiencia desarrollando esta actividad.</Text>
          {videoDisponible ? (
            <View style={styles.videoWrapper}>
              <WebView style={styles.webview} source={{ uri: embedUrl }} allowsFullscreenVideo javaScriptEnabled domStorageEnabled />
            </View>
          ) : (
            <View style={styles.placeholder}>
              <Text style={styles.placeholderIcon}>🎬</Text>
              <Text style={styles.placeholderTitle}>Video pendiente</Text>
              <Text style={styles.placeholderDesc}>Reemplaza YOUTUBE_VIDEO_ID con el ID de tu video.</Text>
            </View>
          )}
        </View>
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>Detalles del video</Text>
          <View style={styles.infoRow}><Text style={styles.infoLabel}>👤 Presentador</Text><Text style={styles.infoValue}>Jose Arturo Dominguez Suriel</Text></View>
          <View style={styles.infoRow}><Text style={styles.infoLabel}>🎯 Contenido</Text><Text style={styles.infoValue}>Experiencia al desarrollar la Actividad 3</Text></View>
          <View style={styles.infoRow}><Text style={styles.infoLabel}>⏱ Duración</Text><Text style={styles.infoValue}>Máximo 5 minutos</Text></View>
          <View style={styles.infoRow}><Text style={styles.infoLabel}>📷 Formato</Text><Text style={styles.infoValue}>Rostro visible en esquina</Text></View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F4F6FA' },
  container: { padding: 20 },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 20, elevation: 3, marginBottom: 16 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#1A1A2E', marginBottom: 4 },
  sectionSub: { fontSize: 13, color: '#888', marginBottom: 16, lineHeight: 19 },
  videoWrapper: { width: '100%', aspectRatio: 16 / 9, borderRadius: 12, overflow: 'hidden', backgroundColor: '#000' },
  webview: { flex: 1 },
  placeholder: { width: '100%', aspectRatio: 16 / 9, borderRadius: 12, backgroundColor: '#E3F2FD', alignItems: 'center', justifyContent: 'center', padding: 20 },
  placeholderIcon: { fontSize: 40, marginBottom: 8 },
  placeholderTitle: { fontSize: 15, fontWeight: '700', color: '#1565C0', marginBottom: 8 },
  placeholderDesc: { fontSize: 12, color: '#555', textAlign: 'center', lineHeight: 18 },
  infoCard: { backgroundColor: '#fff', borderRadius: 16, padding: 16, elevation: 2 },
  infoTitle: { fontSize: 13, fontWeight: '700', color: '#888', marginBottom: 10 },
  infoRow: { flexDirection: 'row', paddingVertical: 9, borderBottomWidth: 0.5, borderBottomColor: '#f0f0f0', flexWrap: 'wrap', gap: 4 },
  infoLabel: { fontSize: 13, color: '#888', width: 120 },
  infoValue: { fontSize: 13, color: '#333', flex: 1 },
});