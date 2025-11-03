import { useRouter } from "expo-router";
import { Alert } from "react-native";
import ProductForm from "../components/ProductForm";
import { ProductsAPI } from "../src/api/fakestore";

export default function CreateProductScreen() {
  const router = useRouter();

  const onSubmit = async (values) => {
    const created = await ProductsAPI.create(values);
    Alert.alert("Éxito", "Producto creado");
    router.push(`/detail?id=${created.id}`);
  };

  return <ProductForm onSubmit={onSubmit} submitLabel="Crear Producto" />;
}
