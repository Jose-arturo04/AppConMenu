import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { StatusBar } from 'expo-status-bar';

import PaginaInicial from './src/screens/PaginaInicial';
import Sumadora from './src/screens/Sumadora';
import TraductorNumeros from './src/screens/TraductorNumeros';
import TablaMultiplicar from './src/screens/TablaMultiplicar';
import Experiencia from './src/screens/Experiencia';
import CustomDrawer from './src/screens/CustomDrawer';

const Drawer = createDrawerNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" backgroundColor="#1565C0" />
      <Drawer.Navigator
        drawerContent={props => <CustomDrawer {...props} />}
        screenOptions={{
          headerStyle: { backgroundColor: '#1565C0' },
          headerTintColor: '#ffffff',
          headerTitleStyle: { fontWeight: '600', fontSize: 17 },
          drawerActiveTintColor: '#1565C0',
          drawerInactiveTintColor: '#555',
        }}>
        <Drawer.Screen name="PaginaInicial" component={PaginaInicial} options={{ title: 'Página Inicial' }} />
        <Drawer.Screen name="Sumadora" component={Sumadora} options={{ title: 'Sumadora' }} />
        <Drawer.Screen name="TraductorNumeros" component={TraductorNumeros} options={{ title: 'Número a Letras' }} />
        <Drawer.Screen name="TablaMultiplicar" component={TablaMultiplicar} options={{ title: 'Tabla de Multiplicar' }} />
        <Drawer.Screen name="Experiencia" component={Experiencia} options={{ title: 'Experiencia Personal' }} />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}