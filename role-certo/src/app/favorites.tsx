import { View, Text, FlatList, StyleSheet, ActivityIndicator, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { useFavorites } from '@/features/favorites/hooks/useFavorites';
import { EventCard } from '@/features/events/components/EventCard';

export default function FavoritesScreen() {
  const { data: favorites, isLoading } = useFavorites();

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#38bdf8" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>❤️ Meus Favoritos</Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backText}>Voltar</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={favorites}
        keyExtractor={(item: any) => item.id}
        renderItem={({ item }) => (
          <EventCard 
            event={item.events} 
            onPress={() => router.push(`/event/${item.events.id}`)} 
          />
        )}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Você ainda não favoritou nenhum evento.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc', paddingTop: 60 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f8fafc' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24, marginBottom: 16 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#0f172a' },
  backText: { fontSize: 16, color: '#38bdf8', fontWeight: 'bold' },
  list: { paddingHorizontal: 24, paddingBottom: 24 },
  emptyText: { textAlign: 'center', color: '#64748b', marginTop: 40, fontSize: 16 },
});