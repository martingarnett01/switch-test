import { useState } from "react";
import { Switch, Text, View } from "react-native";

export default function Settings() {
  const [isEnabled, setIsEnabled] = useState(false);

  return (
    <View style={{ backgroundColor: "#fff", padding: 16, flex: 1 }}>
      <Text>Toggle this switch</Text>
      <Switch
        value={isEnabled}
        onValueChange={setIsEnabled}
      />
    </View>
  );
}
