import { View, Text , Switch } from 'react-native'
import React , {useState} from 'react'
import styles from './style';

const Mon_Switch = () => {

  const [isEnabled, setIsEnabled] = useState(true) ; // ou false par défaut

  const toggleSwitch = () => setIsEnabled(previousState =>!previousState) ;

  return (
    <View style = {styles.Container}>

      <Switch

         trackColor={{false: "#767577" , true : "green"}}
         thumbColor = {isEnabled ? "#ffffff" : "#f4F3f4"}
         ios_backgroundColor={"#3e3e3e"}
         onValueChange={toggleSwitch}
         value = {isEnabled}

      />

    </View>
  )
}

export default Mon_Switch