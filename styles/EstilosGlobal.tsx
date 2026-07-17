import { StyleSheet } from "react-native";

export const globalStyles = StyleSheet.create({

  container:{
    flex:1,
    justifyContent:"center",
    alignItems:"center",
    backgroundColor:"#F5F5F5",
    padding:20
  },

  input:{
        width: "100%",
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 10,
        padding: 12,
        marginBottom: 15,
        backgroundColor: "#fff",
        fontSize: 16,
  },

  icono:{
    fontSize:80,
    marginBottom:20
  },

  titulo:{
    fontSize:30,
    fontWeight:"bold",
    color:"#db5918",
    marginBottom:10
  },

  subtitulo:{
    fontSize:20,
    marginBottom:40,
    color:"#040404"
  },

  boton:{
    backgroundColor:"#15c023",
    paddingVertical:15,
    paddingHorizontal:50,
    borderRadius:10
  },

  textoBoton:{
    color:"#FFF",
    fontSize:18,
    fontWeight:"bold"
  }

});