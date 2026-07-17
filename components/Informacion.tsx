import React from 'react'
import { Alert, Text, TouchableOpacity } from 'react-native'
import { globalStyles } from '../styles/EstilosGlobal'

export default function Informacion(props: any) {

  const mascota = props.item

  function mostrarInformacion() {

    Alert.alert(
      mascota.nombre,
      "Especie: " + mascota.especie +
      "\nRaza: " + mascota.raza +
      "\nEdad: " + mascota.edad
    )

  }

  return (

    <TouchableOpacity
      style={globalStyles.container}
      onPress={mostrarInformacion}
    >

      <Text>
        {mascota.nombre}
      </Text>

    </TouchableOpacity>

  )

}