import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { globalStyles } from "../styles/EstilosGlobal";

export default function WelcomeScreen({ navigation }: any) {
  return (
    <View style={globalStyles.container}>

      <Text style={globalStyles.icono}>🐶</Text>

      <Text style={globalStyles.titulo}>
        Centro Veterinario
      </Text>

      <Text style={globalStyles.subtitulo}>
        Jhan Vega
      </Text>

      <TouchableOpacity
    style={globalStyles.boton}
    onPress={() => navigation.replace("Tabs")}
>
    <Text style={globalStyles.textoBoton}>
        INGRESAR
    </Text>
</TouchableOpacity>
    </View>
  );
}