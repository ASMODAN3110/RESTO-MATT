import { View, Text, TextInput } from 'react-native';
import React from 'react';
import styles from './style';

const Mon_Input = ({ mon_input, value, onChangeText }) => {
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
    </View>
  );
};

export default Mon_Input;
