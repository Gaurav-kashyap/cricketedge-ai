import { StatusBar } from "expo-status-bar";
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import { ParentSummaryCard } from "./src/components/ParentSummaryCard";

export default function App() {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>CrickEdge AI Mobile</Text>
        <Text style={styles.subtitle}>Parent and player performance companion</Text>
        <View style={styles.grid}>
          <ParentSummaryCard title="Attendance" value="88%" />
          <ParentSummaryCard title="Weekly Runs" value="182" />
          <ParentSummaryCard title="AI Insight" value="Performance improving" />
        </View>
      </ScrollView>
      <StatusBar style="light" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#020617" },
  container: { padding: 20, gap: 14 },
  title: { color: "#22C55E", fontWeight: "700", fontSize: 24 },
  subtitle: { color: "#94A3B8", fontSize: 14 },
  grid: { gap: 10 }
});
