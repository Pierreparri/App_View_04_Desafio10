import React from 'react';
import { View, Text, Image } from 'react-native';

function App() {
  return (
    <View style={{ flex: 1, backgroundColor: 'orange', margin: 10 }}>
      
      <View style={{
        alignItems: 'center', backgroundColor: 'skyblue',
        flexDirection: 'column', paddingVertical: 20
      }}>
        <Text style={{ fontSize: 30, color: 'blue', marginBottom: 20 }}>
          Nilce Moretto
        </Text>

        <Image
          source={require('./img/img.jpg')}
          style={{ width: 200, height: 100, borderColor: 'black', borderWidth: 3 }}
        />
      </View>

      <View style={{
        alignItems: 'center', backgroundColor: '#50aa',
        flexDirection: 'row', paddingVertical: 20, paddingHorizontal: 10,
        justifyContent: 'space-around'
      }}>
        <Text style={{
          fontSize: 20, color: 'white', marginBottom: 20, width: '60%',
          textAlign: 'justify'
        }}>
          Nilce Moretto é uma jornalista e criadora de conteúdo brasileira
          conhecida por produzir vídeos sobre tecnologia, games e cotidiano
          no YouTube.
        </Text>

        <Image
          source={require('./img/img2.jpg')}
          style={{ width: 100, height: 100, borderColor: 'green', borderWidth: 5, borderRadius: 50 }}
        />
      </View>

      <View style={{
        alignItems: 'center', backgroundColor: '#ccdcdd',
        flexDirection: 'row', paddingVertical: 20, paddingHorizontal: 10,
        justifyContent: 'space-around'
      }}>
        <Image
          source={require('./img/img3.jpg')}
          style={{
            width: 100, height: 100, borderColor: 'white', borderWidth: 2,
            borderTopLeftRadius: 50, marginHorizontal: 20
          }}
        />

        <Text style={{
          fontSize: 15, color: 'gray', marginBottom: 20, width: '70%',
          textAlign: 'justify'
        }}>
          Ela ficou muito conhecida pelos canais do YouTube{"\n"}
          "Coisa de Nerd" e "Cadê a Chave?".{"\n"}
          Junto com Leon Martins, ela produz conteúdos sobre{"\n"}
          tecnologia, viagens e vida cotidiana.
        </Text>
      </View>
      <View style={{
        width: '100%', position: 'absolute',
        bottom: 15, alignItems: 'center', backgroundColor: 'white',
        padding: 20
      }}>
        <Image source={{uri:'https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Google_Images_2015_logo.svg/1280px-Google_Images_2015_logo.svg.png'}}
          style={{width: 300, height: 100}}
        />
        <View style={{flexDirection: 'row'}}>
            <Text>Pedro Alves Pires - 2026{"\n"}João Victor Felipe - 2026</Text>
        </View>
      </View>
    </View>
  );
}

export default App;
