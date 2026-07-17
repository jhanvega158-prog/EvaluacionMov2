import { Alert, Button, FlatList, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import { globalStyles } from '../styles/EstilosGlobal'
import { supabase } from '../supabase/Config'
import Informacion from '../components/Informacion'

export default function ListarScreen() {

  const [id, setId] = useState('')
  const [nombre, setNombre] = useState('')
  const [especie, setEspecie] = useState('')
  const [raza, setRaza] = useState('')
  const [edad, setEdad] = useState('')
  const [lista, setLista] = useState<any>([])

  async function buscarMascota() {

    const { data, error } = await supabase
      .from('mascotas')
      .select('*')
      .eq('id', id)

    if (error || data.length == 0) {
      Alert.alert("Error", "No se encontró la mascota")
    } else {

      setNombre(data[0].nombre)
      setEspecie(data[0].especie)
      setRaza(data[0].raza)
      setEdad(data[0].edad.toString())

    }

  }

  async function listarMascotas() {

    const { data, error } = await supabase
      .from('mascotas')
      .select('*')

    if (error) {
      Alert.alert("Error", "No existen registros")
    } else {
      setLista(data)
    }

  }

  return (

    <View style={globalStyles.container}>

      <Text style={globalStyles.titulo}>
        Buscar Mascota
      </Text>

      <TextInput
        placeholder='Ingrese el ID'
        style={globalStyles.input}
        onChangeText={setId}
        value={id}
      />

      <Button
        title='Buscar'
        onPress={buscarMascota}
        color="#0f833b"
      />

      <Text>Nombre: {nombre}</Text>
      <Text>Especie: {especie}</Text>
      <Text>Raza: {raza}</Text>
      <Text>Edad: {edad}</Text>

      <View style={{ marginTop: 20 }} />

      <Button
        title='Mostrar Mascotas'
        onPress={listarMascotas}
        color="#072f6b"
      />

      <FlatList
  data={lista}
  renderItem={({ item }) => (
    <Informacion item={item} />
  )}
/>

    </View>

  )

}