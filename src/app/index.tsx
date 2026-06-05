import { BlurView } from "expo-blur";
import { Button, StyleSheet, View } from "react-native";
import Animated, { useSharedValue } from "react-native-reanimated";

const AnimatedBlurView = Animated.createAnimatedComponent(BlurView);

export default function Index() {
  const colors = ["#FF6B6B", "#4ECDC4", "#556270", "#C7F464"];
  const intensity = useSharedValue<number | undefined>(50);

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        {colors.map((bg, i) => (
          <View key={i} style={[styles.box, { backgroundColor: bg }]} />
        ))}
      </View>
      <AnimatedBlurView
        intensity={intensity}
        style={[StyleSheet.absoluteFill, { borderRadius: 16 }]}
      />
      <Button
        title="Toggle Blur"
        onPress={() => {
          intensity.set(0);
          console.log("Current intensity:", intensity.value);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  box: {
    width: 80,
    height: 80,
    margin: 8,
    borderRadius: 8,
  },
});
