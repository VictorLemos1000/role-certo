import { useState } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useEvents } from '@/features/events/hooks/useEvents';
import { EventCard } from '@/features/events/components/EventCard';

const CATEGORIES = ['Todas', 'Música', 'Festa', 'Cultura', 'Feira', 'Especial'];

export default function FeedScreen() {
  const router = useRouter();
  
  // Estados dos filtros
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  const [onlyFree, setOnlyFree] = useState(false);

  // Passa os filtros para o hook
  const { data: events, isLoading, isError, refetch } = useEvents({
    category: selectedCategory === 'Todas' ? undefined : selectedCategory,
    maxPrice: onlyFree ? 0 : undefined,
  });

  if (isLoading && !events) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#38bdf8" />
        <Text style={styles.loadingText}>Buscando os rolês...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>🎯 Rolês por perto</Text>

      {/* Barra de Filtros */}
      <View style={styles.filtersContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoriesScroll}>
          {CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[styles.chip, selectedCategory === cat && styles.chipActive]}
              onPress={() => setSelectedCategory(cat)}
            >
              <Text style={[styles.chipText, selectedCategory === cat && styles.chipTextActive]}>
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        
        {/* Filtro de Grátis */}
        <TouchableOpacity
          style={[styles.chip, onlyFree && styles.chipActive, { marginHorizontal: 24, marginTop: 8 }]}
          onPress={() => setOnlyFree(!onlyFree)}
        >
          <Text style={[styles.chipText, onlyFree && styles.chipTextActive]}>Apenas Grátis</Text>
        </TouchableOpacity>
      </View>
      
      <FlatList
        data={events}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <EventCard 
            event={item} 
            onPress={() => router.push(`/event/${item.id}`)} 
          />
        )}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Nenhum evento encontrado com esses filtros.</Text>
        }
        refreshing={isLoading}
        onRefresh={refetch}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc', paddingTop: 60 },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#0f172a', paddingHorizontal: 24, marginBottom: 16 },
  filtersContainer: { marginBottom: 16 },
  categoriesScroll: { paddingHorizontal: 24, gap: 8 },
  chip: { paddingVertical: 8, paddingHorizontal: 16, borderRadius: 20, backgroundColor: '#e2e8f0' },
  chipActive: { backgroundColor: '#38bdf8' },
  chipText: { fontSize: 14, color: '#0f172a' },
  chipTextActive: { color: '#fff', fontWeight: 'bold' },
  list: { paddingHorizontal: 24, paddingBottom: 24 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f8fafc' },
  loadingText: { marginTop: 12, color: '#64748b', fontSize: 16 },
  emptyText: { textAlign: 'center', color: '#64748b', marginTop: 40, fontSize: 16 },
});