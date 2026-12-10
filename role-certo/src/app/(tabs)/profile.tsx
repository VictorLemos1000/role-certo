import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { useCreateEvent } from '@/features/events/hooks/useCreateEvent';

const CATEGORIES = ['Música', 'Festa', 'Cultura', 'Feira', 'Especial'];

export default function PublishScreen() {
  const { mutateAsync: createEvent, isPending } = useCreateEvent();
  
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [venueName, setVenueName] = useState('');
  const [dateString, setDateString] = useState(''); 
  const [price, setPrice] = useState('0');
  const [description, setDescription] = useState('');
  const [posterUrl, setPosterUrl] = useState(''); // <-- Estado da imagem

  async function handlePublish() {
    if (!title || !category || !venueName || !dateString) {
      Alert.alert('Atenção', 'Preencha todos os campos obrigatórios (*).');
      return;
    }

    try {
      const formattedDate = new Date(dateString).toISOString();

      await createEvent({
        title,
        category,
        venue_name: venueName,
        event_date: formattedDate,
        price: parseFloat(price) || 0,
        description,
        poster_url: posterUrl, // <-- Enviando a imagem
      });
      
      Alert.alert('Sucesso', 'Evento publicado com sucesso!');
      
      // Limpa o formulário
      setTitle('');
      setCategory('');
      setVenueName('');
      setDateString('');
      setPrice('0');
      setDescription('');
      setPosterUrl('');
      
    } catch (error: any) {
      Alert.alert('Erro', error.message);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.headerTitle}>Publicar Evento</Text>

      <Text style={styles.label}>Título do Evento *</Text>
      <TextInput style={styles.input} value={title} onChangeText={setTitle} placeholder="Ex: Show de Rock" />

      <Text style={styles.label}>Categoria *</Text>
      <View style={styles.chips}>
        {CATEGORIES.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[styles.chip, category === cat && styles.chipActive]}
            onPress={() => setCategory(cat)}
          >
            <Text style={[styles.chipText, category === cat && styles.chipTextActive]}>{cat}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Local *</Text>
      <TextInput style={styles.input} value={venueName} onChangeText={setVenueName} placeholder="Ex: Bar do Zé" />

      <Text style={styles.label}>Data e Hora (AAAA-MM-DD HH:MM) *</Text>
      <TextInput style={styles.input} value={dateString} onChangeText={setDateString} placeholder="Ex: 2026-10-15 21:00" />

      <Text style={styles.label}>Preço (0 para grátis)</Text>
      <TextInput style={styles.input} value={price} onChangeText={setPrice} keyboardType="numeric" />

      <Text style={styles.label}>URL do Pôster (Opcional)</Text>
      <TextInput 
        style={styles.input} 
        value={posterUrl} 
        onChangeText={setPosterUrl} 
        placeholder="https://exemplo.com/imagem.jpg" 
        autoCapitalize="none"
      />

      <Text style={styles.label}>Descrição</Text>
      <TextInput style={[styles.input, styles.textarea]} value={description} onChangeText={setDescription} multiline />

      <TouchableOpacity style={styles.button} onPress={handlePublish} disabled={isPending}>
        <Text style={styles.buttonText}>{isPending ? 'Publicando...' : 'Publicar Evento'}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, backgroundColor: '#f8fafc', flexGrow: 1, paddingTop: 60 },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#0f172a', marginBottom: 16 },
  label: { fontSize: 14, fontWeight: 'bold', color: '#0f172a', marginBottom: 4, marginTop: 12 },
  input: { backgroundColor: '#fff', borderRadius: 12, padding: 14, borderWidth: 1, borderColor: '#cbd5e1' },
  textarea: { minHeight: 80, textAlignVertical: 'top' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 4 },
  chip: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 20, backgroundColor: '#e2e8f0' },
  chipActive: { backgroundColor: '#38bdf8' },
  chipText: { fontSize: 14, color: '#0f172a' },
  chipTextActive: { color: '#fff', fontWeight: 'bold' },
  button: { backgroundColor: '#38bdf8', borderRadius: 12, padding: 16, alignItems: 'center', marginTop: 24, marginBottom: 40 },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});