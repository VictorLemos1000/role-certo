import { View, Text, StyleSheet, ActivityIndicator, ScrollView, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { useEvent } from '@/features/events/hooks/useEvent';
import { useAuth } from '@/features/auth/hooks/useAuth';

export default function EventDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { session } = useAuth();
  
  // Puxando a função de cancelar evento junto com os dados
  const { data: event, isLoading, isError, cancelEvent } = useEvent(id);

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#38bdf8" />
      </View>
    );
  }

  if (isError || !event) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Evento não encontrado.</Text>
      </View>
    );
  }

  const dateFormatted = new Date(event.event_date).toLocaleDateString('pt-BR', {
    weekday: 'long', day: '2-digit', month: 'long', hour: '2-digit', minute: '2-digit'
  });

  // Verifica se o usuário logado é o dono do evento
  const isOwner = session?.user?.id === event?.artist_id;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.category}>{event.category}</Text>
        <Text style={styles.title}>{event.title}</Text>
        <Text style={styles.price}>
          {event.price > 0 ? `Ingresso: R$ ${event.price.toFixed(2)}` : 'Evento Gratuito'}
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📍 Local</Text>
        <Text style={styles.text}>{event.venue_name}</Text>
        {event.address && <Text style={styles.subText}>{event.address}</Text>}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🕐 Data e Hora</Text>
        <Text style={styles.text}>{dateFormatted}</Text>
      </View>

      {event.description && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📝 Sobre o evento</Text>
          <Text style={styles.text}>{event.description}</Text>
        </View>
      )}

      {/* Botão de Cancelar (Só aparece se for o dono do evento e não estiver cancelado) */}
      {isOwner && event.status !== 'cancelled' && (
        <TouchableOpacity 
          style={styles.cancelButton} 
          onPress={() => cancelEvent.mutate()}
          disabled={cancelEvent.isPending}
        >
          <Text style={styles.cancelButtonText}>
            {cancelEvent.isPending ? 'Cancelando...' : 'Cancelar Evento'}
          </Text>
        </TouchableOpacity>
      )}

      <TouchableOpacity style={styles.button} onPress={() => router.back()}>
        <Text style={styles.buttonText}>Voltar para o Feed</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc', padding: 24 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f8fafc' },
  errorText: { color: '#ef4444', fontSize: 16 },
  header: { marginBottom: 24, borderBottomWidth: 1, borderColor: '#e2e8f0', paddingBottom: 16 },
  category: { fontSize: 14, fontWeight: 'bold', color: '#38bdf8', textTransform: 'uppercase', marginBottom: 8 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#0f172a', marginBottom: 12 },
  price: { fontSize: 16, fontWeight: 'bold', color: '#16a34a' },
  section: { marginBottom: 24 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#0f172a', marginBottom: 8 },
  text: { fontSize: 16, color: '#475569', lineHeight: 24 },
  subText: { fontSize: 14, color: '#94a3b8', marginTop: 4 },
  cancelButton: { backgroundColor: '#fee2e2', borderRadius: 12, padding: 16, alignItems: 'center', marginTop: 16 },
  cancelButtonText: { color: '#ef4444', fontWeight: 'bold', fontSize: 16 },
  button: { backgroundColor: '#e2e8f0', borderRadius: 12, padding: 16, alignItems: 'center', marginTop: 16, marginBottom: 40 },
  buttonText: { color: '#0f172a', fontWeight: 'bold', fontSize: 16 },
});