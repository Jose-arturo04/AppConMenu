import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { DrawerContentScrollView } from '@react-navigation/drawer';

const menuIcons: Record<string, string> = {
  PaginaInicial: '👤',
  Sumadora: '➕',
  TraductorNumeros: '🔤',
  TablaMultiplicar: '✖️',
  Experiencia: '▶️',
};

export default function CustomDrawer(props: any) {
  return (
    <DrawerContentScrollView {...props} contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>JA</Text>
        </View>
        <Text style={styles.name}>Jose Arturo</Text>
        <Text style={styles.subtitle}>Dominguez Suriel</Text>
        <Text style={styles.mat}>Matrícula: 2023-0249</Text>
      </View>
      <View style={styles.divider} />
      {props.state.routes.map((route: any, index: number) => {
        const isFocused = props.state.index === index;
        const label = props.descriptors[route.key].options.title || route.name;
        return (
          <TouchableOpacity
            key={route.key}
            onPress={() => props.navigation.navigate(route.name)}
            style={[styles.item, isFocused && styles.itemActive]}>
            <Text style={styles.icon}>{menuIcons[route.name] || '•'}</Text>
            <Text style={[styles.label, isFocused && styles.labelActive]}>{label}</Text>
          </TouchableOpacity>
        );
      })}
    </DrawerContentScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { backgroundColor: '#1565C0', padding: 24, paddingTop: 40, alignItems: 'center' },
  avatar: { width: 70, height: 70, borderRadius: 35, backgroundColor: 'rgba(255,255,255,0.25)', alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  avatarText: { fontSize: 26, fontWeight: '700', color: '#fff' },
  name: { fontSize: 16, fontWeight: '700', color: '#fff' },
  subtitle: { fontSize: 14, color: 'rgba(255,255,255,0.8)', marginTop: 2 },
  mat: { fontSize: 11, color: 'rgba(255,255,255,0.6)', marginTop: 4 },
  divider: { height: 1, backgroundColor: '#eee', marginVertical: 8 },
  item: { flexDirection: 'row', alignItems: 'center', paddingVertical: 13, paddingHorizontal: 20, borderRadius: 10, marginHorizontal: 8, marginVertical: 1 },
  itemActive: { backgroundColor: '#E3F2FD' },
  icon: { fontSize: 18, marginRight: 14 },
  label: { fontSize: 14, color: '#444' },
  labelActive: { color: '#1565C0', fontWeight: '600' },
});