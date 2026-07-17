import { Alert, Button, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import { globalStyles } from '../styles/EstilosGlobal'
import { supabase } from '../supabase/Config'

export default function AgregarScreen() {

  const [nombre, setNombre] = useState('')
  const [especie, setEspecie] = useState('')
  const [raza, setRaza] = useState('')
  const [edad, setEdad] = useState('')

  async function guardarMascota () {

   const { error } = await supabase
  .from('mascotas')
  .insert({
    nombre: nombre,
    especie: especie,
    raza: raza,
    edad: Number(edad)
  })

  if (error) {
    Alert.alert("Error", "Error al registrar la mascota")
  } else {
    Alert.alert("Registro", "Mascota registrada correctamente")
    
    setNombre('')
    setEspecie('')
    setRaza('')
    setEdad('')
  }
  }
  return (
    <View style={globalStyles.container}>

      <Text style={globalStyles.titulo}>
        Registro de Mascotas
      </Text>

      <TextInput
        placeholder='Nombre'
        style={globalStyles.input}
        onChangeText={setNombre}
        value={nombre}
      />

      <TextInput
        placeholder='Especie'
        style={globalStyles.input}
        onChangeText={setEspecie}
        value={especie}
      />

      <TextInput
        placeholder='Raza'
        style={globalStyles.input}
        onChangeText={setRaza}
        value={raza}
      />

      <TextInput
        placeholder='Edad'
        style={globalStyles.input}
        onChangeText={setEdad}
        value={edad}
      />

      <Button
        title='Guardar'
        onPress={guardarMascota}
        color="#0f833b"
      />

    </View>
  )
}