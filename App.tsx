import React, { useEffect, useState } from 'react'
import { Text, View, StyleSheet } from 'react-native'



function App() {

  const [text, setText] = useState('Hello Users') 

  useEffect(function () {
    const mainFunc = setTimeout(function () {
     setText('')
    }, 5000)

    return () => {
      clearTimeout(mainFunc)
    }
  }, [])

  return (
    <>
      <View style={styles.container}>
        {text ? <Text style={styles.mainText}>{text}</Text> : null}
      </View>
    </>
  )  
}


export default App



const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'black'
  },

  mainText: {
    color: 'white',
    fontSize: 20,
    fontWeight: '800'
  }
})
