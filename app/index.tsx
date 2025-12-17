import { useRouter } from "expo-router";
import { useState } from "react";
import { Button, Switch, Text, View } from "react-native";

export default function Index() {
  const router = useRouter();
  const [isEnabled, setIsEnabled] = useState(false);

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>1. Open Settings</Text>
      <View style={{ marginTop: 8, marginBottom: 8 }}>
        <Button
          title="Settings"
          onPress={() => router.push("/settings")}
        />
      </View>
      <Text>2. Toggle the switch</Text>
      <Text>3. Return to this page (index)</Text>
      <Text>4. Return to Settings</Text>
      <Text>5. Toggle the switch again and oberve the issue</Text>
      <View style={{ marginTop: 20, backgroundColor: "white", margin: 16, padding: 16 }}>
        <Text>In between the steps, try toggling this switch</Text>
        <View style={{ flexDirection: "row", alignItems: "center", marginTop: 8, gap: 8 }}>
          <Text>Toggle this switch</Text>
          <Switch
            value={isEnabled}
            onValueChange={setIsEnabled}
          />
        </View>
        <Text>And also try going to this other page and toggling the switch there</Text>
        <Button
          title="Other page"
          onPress={() => router.push("/other")}
        />
      </View>
    </View>
  );
}
