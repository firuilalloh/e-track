import { TouchableOpacity, Text, StyleSheet } from 'react-native';

// Kita terima props: title, onPress, dan color
export default function MyButton({ title, onPress, color = '#007AFF' }) {
  return (
    <TouchableOpacity 
      style={[styles.button, { backgroundColor: color }]} 
      onPress={onPress}
    >
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 8,
    alignItems: 'center',
    marginVertical: 10,
    width: '100%', // Biar lebar tombol konsisten
  },
  text: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
