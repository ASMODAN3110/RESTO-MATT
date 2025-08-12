import React, { useState, useEffect } from 'react';
import { Switch } from 'react-native';

const Mon_Switch = ({ disponibilite, onToggleExternal, platId, idDuRestaurant }) => {
  const [isEnabled, setIsEnabled] = useState(disponibilite === 'oui');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsEnabled(disponibilite === 'oui');
  }, [disponibilite]);

  const toggleSwitch = async () => {
    if (isLoading) return;

    const newValue = !isEnabled;
    setIsEnabled(newValue);
    setIsLoading(true);

    try {
      // Appel simplifié - onToggleExternal gère déjà l'ID
      await onToggleExternal(newValue);
    } catch (error) {
      setIsEnabled(!newValue);
      console.error("Erreur lors du changement de disponibilité :", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Switch
      trackColor={{ false: "#767577", true: "#81b0ff" }}
      thumbColor={isEnabled ? "#f5dd4b" : "#f4f3f4"}
      ios_backgroundColor="#3e3e3e"
      onValueChange={toggleSwitch}
      value={isEnabled}
      disabled={isLoading}
    />
  );
};

export default Mon_Switch;