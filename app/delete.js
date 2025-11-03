import { useLocalSearchParams, useRouter } from "expo-router";
import { Alert, Button, Text, View } from "react-native";
import { ProductsAPI } from "../src/api/fakestore";

export default function DeleteProductScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const handleDelete = async () => {
    await ProductsAPI.remove(id);
    Alert.alert("Eliminado", "Producto borrado");
    router.push("/");
  };

  return (
    <View style={{ flex:1, justifyContent:"center", alignItems:"center", gap:20 }}>
      <Text>¿Seguro que querés eliminar el producto {id}?</Text>
      <Button title="Eliminar" color="red" onPress={handleDelete} />
      <Button title="Cancelar" onPress={() => router.back()} />
    </View>
  );
}
