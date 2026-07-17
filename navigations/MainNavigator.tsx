import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import WelcomeScreen from '../screens/WelcomeScreen';
import AgregarScreen from '../screens/AgregarScreen';
import ListarScreen from '../screens/ListarScreen';
import GestionarScreen from '../screens/GestionarScreen';
import Peliculas from '../screens/Peliculas';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function MyTabs() {
  return (
    <Tab.Navigator>
      
      <Tab.Screen
        name="Agregar"
        component={AgregarScreen}
      />

      <Tab.Screen
        name="Listar"
        component={ListarScreen}
      />

      <Tab.Screen
        name="Gestionar"
        component={GestionarScreen}
      />

      <Tab.Screen
        name="Películas"
        component={Peliculas}
      />
    </Tab.Navigator>
  );
}

export default function MainNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator>

        <Stack.Screen
          name="Welcome"
          component={WelcomeScreen}
        />

        <Stack.Screen
          name="Tabs"
          component={MyTabs}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}