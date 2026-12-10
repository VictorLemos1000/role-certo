import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Event } from '../types/event';

export function EventCard({ event, onPress }: { event: Event; onPress: () => void }) {
  const dateFormatted = new Date(event.event_date).toLocaleDateString('pt-BR', {
    day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit'
  });

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.imageContainer}>
        {event.poster_url ? (
          <Image source={{ uri: event.poster_url }} style={styles.image} />
        ) : (
          <View style={styles.placeholderImage}>
            <Text style={styles.placeholderText}>
              {event.category === 'Música' ? '🎵' : event.category === 'Feira' ? '🛍️' : '🎉'}
            </Text>
          </View>
        )}
        <View style={styles.categoryBadge}>
          <Text style={styles.categoryText}>{event.category}</Text>
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title} numberOfLines={2}>{event.title}</Text>
          <Text style={styles.price}>
            {event.price > 0 ? `R$ ${event.price.toFixed(2)}` : 'Grátis'}
          </Text>
        </View>
        
        <Text style={styles.info}>📍 {event.venue_name}</Text>
        <Text style={styles.info}>🕐 {dateFormatted}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: 16, marginBottom: 16, overflow: 'hidden', borderWidth: 1, borderColor: '#e2e8f0', elevation: 2 },
  imageContainer: { height: 140, backgroundColor: '#e2e8f0', position: 'relative' },
  image: { width: '100%', height: '100%' },
  placeholderImage: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f1f5f9' },
  placeholderText: { fontSize: 48 },
  categoryBadge: { position: 'absolute', top: 12, left: 12, backgroundColor: '#38bdf8', paddingVertical: 4, paddingHorizontal: 12, borderRadius: 20 },
  categoryText: { color: '#fff', fontSize: 12, fontWeight: 'bold', textTransform: 'uppercase' },
  content: { padding: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 },
  title: { fontSize: 18, fontWeight: 'bold', color: '#0f172a', flex: 1, marginRight: 8 },
  price: { fontSize: 15, fontWeight: 'bold', color: '#16a34a' },
  info: { fontSize: 14, color: '#64748b', marginTop: 4 },
});