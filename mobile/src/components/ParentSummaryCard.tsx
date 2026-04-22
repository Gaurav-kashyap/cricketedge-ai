import { StyleSheet, Text, View } from "react-native";

export function ParentSummaryCard({ title, value }: { title: string; value: string }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#0F172A",
    borderColor: "#1E293B",
    borderWidth: 1,
    borderRadius: 12,
    padding: 16
  },
  title: { color: "#94A3B8", fontSize: 13 },
  value: { color: "#22C55E", fontSize: 20, fontWeight: "700", marginTop: 8 }
});
