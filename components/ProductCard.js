import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

export default function ProductCard({ product, onPress }) {
  return (
    <Pressable onPress={onPress} style={styles.card}>
      <Image source={{ uri: product.image }} style={styles.image} />
      <View style={{ flex: 1 }}>
        <Text numberOfLines={2}>{product.title}</Text>
        <Text style={{ fontWeight:'bold' }}>${product.price}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card:{ flexDirection:'row', backgroundColor:'#fff', padding:10, borderRadius:10, marginBottom:10, elevation:2 },
  image:{ width:70, height:70, borderRadius:8 }
});
