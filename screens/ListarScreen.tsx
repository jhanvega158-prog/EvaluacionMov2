import { Button, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import { globalStyles } from '../styles/EstilosGlobal'
import { supabase } from '../supabase/Config'

export default function GestionarScreen() {

  const [idEditar, setIdEditar] = useState('')
  const [nombre, setNombre] = useState('')
  const [especie, setEspecie] = useState('')
  const [raza, setRaza] = useState('')
  const [edad, setEdad] = useState('')

  const [idEliminar, setIdEliminar] = useState('')

  async function editarMascota() {

    await supabase
      .from('mascotas')
      .update({
        nombre: nombre,
        especie: especie,
        raza: raza,
        edad: Number(edad)
      })
      .eq('id', idEditar)

    setIdEditar('')
    setNombre('')
    setEspecie('')
    setRaza('')
    setEdad('')

  }

  async function eliminarMascota() {

    await supabase
      .from('mascotas')
      .delete()
      .eq('id', idEliminar)

    setIdEliminar('')

  }

  return (

    <View style={globalStyles.container}>

      <Text style={globalStyles.titulo}>
        Editar
      </Text>

      <TextInput
        placeholder='Ingrese Id'
        style={globalStyles.input}
        onChangeText={setIdEditar}
        value={idEditar}
      />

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
        title='Editar'
        onPress={editarMascota}
        color="#0f833b"
      />

      <View style={{ marginTop: 30 }} />


      <TextInput
        placeholder='Ingrese Id'
        style={globalStyles.input}
        onChangeText={setIdEliminar}
        value={idEliminar}
      />

      <Button
        title='Eliminar'
        onPress={eliminarMascota}
        color="#a80909"
      />

    </View>

  )

}