import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

const SafeBox = ({children}) => {
 const insest = useSafeAreaInsets()
    return (
    <View style={[styles.container, {paddingTop:insest.top}]}>
      {children}
    </View>
  )
}

export default SafeBox

const styles = StyleSheet.create({
    container:{
        flex:1,
    }
})