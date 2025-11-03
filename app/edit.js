import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Alert } from "react-native";
import { ProductsAPI } from "../src/api/fakestore";
import ProductForm from "../src/components/ProductForm";

export default function EditProductScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [initial, setInitial] = useState(null);

  useEffect(() => {
    ProductsAPI.get(id).then(setInitial);
  }, []);

  const onSubmit = async (values) => {
    await ProductsAPI.update(id, values);
    Alert.alert("Éxito", "Producto actualizado");
    router.back();
  };

  if (!initial) return null;
  return <ProductForm initial={initial} onSubmit={onSubmit} submitLabel="Guardar cambios" />;
}
