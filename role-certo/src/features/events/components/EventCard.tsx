import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Event } from '../types/event';
import { useFavorites } from '@/features/favorites/hooks/useFavorites';

export function EventCard({ event, onPress }: { event: Event; onPress: () => void }) {
  const { data: favorites, toggleFavorite } = useFavorites();
  const isFavorite = favorites?.some((fav: any) => fav.event_id === event.id);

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
            <Text style={styles.placeholderText}>🎵</Text>
          </View>
        )}
        
        {/* Botão de Favorito sobreposto na imagem */}
        <TouchableOpacity 
          style={styles.favButton} 
          onPress={() => toggleFavorite.mutate({ eventId: event.id, isFavorite: !!isFavorite })}
        >
          <Text style={{ fontSize: 20 }}>{isFavorite ? '❤️' : '🤍'}</Text>
        </TouchableOpacity>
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
  card: { 
    backgroundColor: '#fff', 
    borderRadius: 16, 
    marginBottom: 16, 
    overflow: 'hidden', 
    borderWidth: 1, 
    borderColor: '#e2e8f0', 
    elevation: 2 
  },
  imageContainer: { 
    height: 140, 
    backgroundColor: '#e2e8f0', 
    position: 'relative' 
  },
  image: { 
    width: '100%', 
    height: '100%' 
  },
  placeholderImage: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: '#f1f5f9' 
  },
  placeholderText: { 
    fontSize: 48 
  },
  favButton: { 
    position: 'absolute', 
    top: 12, 
    right: 12, 
    backgroundColor: 'rgba(255,255,255,0.8)', 
    padding: 8, 
    borderRadius: 20 
  },
  content: { 
    padding: 16 
  },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'flex-start', 
    marginBottom: 8 
  },
  title: { 
    fontSize: 18, 
    fontWeight: 'bold', 
    color: '#0f172a', 
    flex: 1, 
    marginRight: 8 
  },
  price: { 
    fontSize: 15, 
    fontWeight: 'bold', 
    color: '#16a34a' 
  },
  info: { 
    fontSize: 14, 
    color: '#64748b', 
    marginTop: 4 
  },
});