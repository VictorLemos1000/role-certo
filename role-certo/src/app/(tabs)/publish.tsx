import { StyleSheet, Text, View } from 'react-native';

export default function PublishScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>➕ Publicar evento (em breve)</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f8fafc' },
  text: { fontSize: 18, color: '#64748b' },
});