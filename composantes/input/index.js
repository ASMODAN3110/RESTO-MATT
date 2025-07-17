import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import React from 'react';
import styles from './style';

const Mon_Input = ({ mon_input, value, onChangeText , suggestions = [] , onSuggestionPress }) => {
  return (
    <View
      style={[
        { marginTop: mon_input["marginTop"] },
        { marginLeft: mon_input["marginLeft"] }
      ]}
    >
      <Text style={[{ color: mon_input["couleur_du_label"] }]}>
        {mon_input.label}
      </Text>

      <TextInput
    
        onChangeText={onChangeText}
        style={[
          styles.Mon_Input,
          { maxWidth: mon_input["maxWidth"] },
          { borderColor: mon_input["borderColor"] },
          { color: mon_input.couleur_du_texte },
        ]}
        placeholder={mon_input["placeholder"]}
        value={value}
        placeholderTextColor={mon_input.couleur_du_texte}
      />

      {/* Liste déroulante de suggestions*/}
      {suggestions.length > 0 && (

         <View style = {{backgroundColor : "white" , borderWidth : 1 , borderColor : "#ccc" , maxWidth: mon_input["maxWidth"] , borderRadius : 10  }}>
           {suggestions.map((suggestion,index) => (

             <TouchableOpacity key={index} onPress={() => onSuggestionPress(suggestion)}>

              <Text style = {{ padding: 10 } }>{suggestion}</Text>

             </TouchableOpacity>
            
           ))}
         </View>

      )}
    </View>
  );
};

export default Mon_Input;
