import { ImageBackground, StyleSheet, Text, View, Image } from 'react-native';

export default function App() {
  return (
    <ImageBackground 
      source={{ uri: 'https://picsum.photos/400/600' }}


      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.card}>
        <Text style={styles.title}>🎓 Student Card</Text>
        <Image 
          source={require('./assets/beach.jpg')} // or use a real photo later
          style={styles.photo}
        />
        <View style={styles.info}>
          <Text style={styles.label}>Name:</Text>
          <Text style={styles.value}>Anass Maskine</Text>
        </View>
        <View style={styles.info}>
          <Text style={styles.label}>ID:</Text>
          <Text style={styles.value}>STU2025-001</Text>
        </View>
        <View style={styles.info}>
          <Text style={styles.label}>Department:</Text>
          <Text style={styles.value}>Computer Engineering</Text>
        </View>
        <Text style={styles.footer}>Valid for Academic Year 2025</Text>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    width: 300,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#1a1a1a',
  },
  photo: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginVertical: 10,
  },
  info: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '90%',
    marginVertical: 5,
  },
  label: {
    fontWeight: 'bold',
    color: '#333',
  },
  value: {
    color: '#000',
  },
  footer: {
    marginTop: 10,
    fontSize: 12,
    color: '#555',
  },
});

