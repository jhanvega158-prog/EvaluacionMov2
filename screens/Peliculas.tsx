import React, { useEffect, useState } from 'react'
import { FlatList, Image, Text, View } from 'react-native'
import { globalStyles } from '../styles/EstilosGlobal'

export default function Peliculas() {

  const [peliculas, setPeliculas] = useState<any>([])

  async function leerPeliculas() {
    const respuesta = await fetch("https://jritsqmet.github.io/web-api/peliculas2.json")
    const data = await respuesta.json()
    setPeliculas(data.peliculas)

  }

  useEffect(() => {
    leerPeliculas()
  }, [])

  return (

    <View style={globalStyles.container}>

      <Text style={globalStyles.titulo}>
        Películas
      </Text>

      <FlatList
        data={peliculas}
        renderItem={({ item }) => (

          <View
            style={{
              borderWidth: 1,
              borderColor: "#ccc",
              padding: 10,
              marginBottom: 15,
              borderRadius: 10
            }}
          >

            <Image
              source={{ uri: item.enlaces.image }}
              style={{
                width: 150,
                height: 220,
                alignSelf: 'center'
              }}
            />

            <Text>
              Título: {item.titulo}
            </Text>

            <Text>
              Año: {item.anio}
            </Text>

            <Text>
              Director: {item.detalles.director}
            </Text>

          </View>

        )}
      />

    </View>

  )

}