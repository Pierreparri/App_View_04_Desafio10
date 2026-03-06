import React from 'react'; 
import { View } from 'react-native'; 

function App() {
  return (
    <View style={{ 
      flex: 1, 
      marginBottom: 50, 
      backgroundColor: "orange", 
      flexDirection: 'column', 
      justifyContent: 'center', 
      alignItems: 'flex-start'
    }}>
      

      <View style={{ 
        width: 70, height: 70, 
        backgroundColor: 'powderblue',
        marginBottom: 10 
      }}>
      </View>


      <View style={{ 
        width: 70, height: 70, 
        backgroundColor: 'skyblue',
        marginBottom: 10 
      }}>
      </View>

      <View style={{ 
        width: 70, height: 70, 
        backgroundColor: 'steelblue' 
      }}>
      </View>

    </View>
  );
}

export default App;