import React from 'react';
import { View, Text, Image, ScrollView } from 'react-native';

function App() {

  const AUTOR = "Jhonata Henrique de Souza Velasques";
  const DATA = "2026";

  const dogs = [
    {
      nome: 'Dogue Alemão',
      peso: '70 - 90 kg',
      origem: 'Alemanha',
      foto: 'https://placedog.net/200/200?id=10'
    },
    {
      nome: 'Mastim Inglês',
      peso: '80 - 100 kg',
      origem: 'Inglaterra',
      foto: 'https://placedog.net/200/200?id=20'
    },
    {
      nome: 'São Bernardo',
      peso: '64 - 120 kg',
      origem: 'Suíça',
      foto: 'https://placedog.net/200/200?id=30'
    },
    {
      nome: 'Terra Nova',
      peso: '60 - 70 kg',
      origem: 'Canadá',
      foto: 'https://placedog.net/200/200?id=40'
    },
    {
      nome: 'Leonberger',
      peso: '50 - 77 kg',
      origem: 'Alemanha',
      foto: 'https://placedog.net/200/200?id=50'
    }
  ];

  return (
    <View style={{ flex: 1, backgroundColor: '#ddd', padding: 10 }}>

      {/* CABEÇALHO */}
      <View style={{
        backgroundColor: '#8B0000',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        alignItems: 'center',
        padding: 15
      }}>
        <Text style={{ color: 'white', fontSize: 22, fontWeight: 'bold' }}>
          MAIORES CACHORROS DO MUNDO
        </Text>

        <Image
          source={{ uri: 'https://cdn-icons-png.flaticon.com/512/616/616408.png' }}
          style={{ width: 80, height: 80, marginVertical: 10 }}
        />

        <Text style={{ color: 'yellow', fontWeight: 'bold' }}>
          APP PETS
        </Text>
      </View>

      {/* LISTA */}
      <ScrollView style={{ flex: 1 }}>

        {dogs.map((dog, index) => (
          <View key={index} style={{
            flexDirection: 'row',
            backgroundColor: '#7fb3c9',
            marginTop: 10,
            padding: 10,
            borderRadius: 5,
            alignItems: 'center'
          }}>

            {/* IMAGEM À ESQUERDA */}
            <Image
              source={{ uri: dog.foto }}
              style={{
                width: 70,
                height: 70,
                borderRadius: 10,
                marginRight: 15
              }}
            />

            {/* INFORMAÇÕES */}
            <View>
              <Text>
                Nome: <Text style={{ fontWeight: 'bold', fontSize: 16 }}>{dog.nome}</Text>
              </Text>
              <Text>Peso: {dog.peso}</Text>
              <Text>Origem: {dog.origem}</Text>
            </View>

          </View>
        ))}

      </ScrollView>

      {/* RODAPÉ */}
      <View style={{
        backgroundColor: '#8B0000',
        padding: 10,
        flexDirection: 'row',
        justifyContent: 'space-between'
      }}>
        <Text style={{ color: 'yellow' }}>{AUTOR}</Text>
        <Text style={{ color: 'yellow' }}>{DATA}</Text>
      </View>

    </View>
  );
}

export default App;