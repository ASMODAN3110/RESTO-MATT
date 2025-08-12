// Mon_Switch.js (modif minimale)
import { View, Switch } from 'react-native';
import React, { useState, useEffect } from 'react';
import styles from './style';

const Mon_Switch = ({ disponibilite, onToggleExternal = null, platId = null, idDuRestaurant = null }) => {
  const [isEnabled, setIsEnabled] = useState(disponibilite === "ouvert");

  useEffect(() => {
    setIsEnabled(disponibilite === "ouvert");
  }, [disponibilite]);

  const toggleSwitch = () => {
    const newValue = !isEnabled;
    setIsEnabled(newValue);

    // appel optionnel vers le parent sans modifier le reste
    if (typeof onToggleExternal === 'function') {
      try {
        onToggleExternal(newValue, { platId, idDuRestaurant });
      } catch (e) {
        console.warn('onToggleExternal error', e);
      }
    }
  };

  return (
    <View style={styles.Container}>
      <Switch
        trackColor={{ false: "#767577", true: "green" }}
        thumbColor={isEnabled ? "#ffffff" : "#f4F3f4"}
        ios_backgroundColor={"#3e3e3e"}
        onValueChange={toggleSwitch}
        value={isEnabled}
      />
    </View>
  );
};

export default Mon_Switch;
