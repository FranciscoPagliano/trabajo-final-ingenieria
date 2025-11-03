import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Button, Image, ScrollView, Text, View } from "react-native";
import { ProductsAPI } from "../src/api/fakestore";
import Loading from "../src/components/Loading";

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    ProductsAPI.get(id).then(setProduct);
  }, []);

  if (!product) return <Loading />;

  return (
    <ScrollView contentContainerStyle={{ padding: 15 }}>
      <Image source={{ uri: product.image }} style={{ width:"100%", height:300, borderRadius:10 }} />
      <Text style={{ fontSize:20, fontWeight:"bold", marginTop:10 }}>{product.title}</Text>
      <Text style={{ fontSize:18, marginVertical:10 }}>${product.price}</Text>
      <Text>{product.description}</Text>

      <View style={{ marginTop: 20 }}>
        <Button title="Editar" onPress={() => router.push(`/edit?id=${id}`)} />
        <View style={{ height: 10 }} />
        <Button title="Eliminar" color="red" onPress={() => router.push(`/delete?id=${id}`)} />
      </View>
    </ScrollView>
  );
}
