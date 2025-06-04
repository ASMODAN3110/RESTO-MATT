import { View, Text , Image} from 'react-native'
import React from 'react'
import styles from './style'


const Dashboard = () => {
  return (
    <View style={styles.header}>
      <Image source={require('../../assets/jpg/MattLogo.jpg')} style={styles.logo}/>
      
    </View>
  )
}

export default Dashboard