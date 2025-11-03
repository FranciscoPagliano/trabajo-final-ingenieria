import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Button, FlatList, RefreshControl, View } from "react-native";
import { ProductsAPI } from "../src/api/fakestore";
import ErrorState from "../src/components/ErrorState";
import Loading from "../src/components/Loading";
import ProductCard from "../src/components/ProductCard";

export default function ProductListScreen() {
  const router = useRouter();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  const load = async () => {
    try {
      const res = await ProductsAPI.list();
      setData(res);
    } catch {
      setError("No se pudieron cargar los productos");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => { load(); }, []);

  if (loading) return <Loading />;
  if (error) return <ErrorState message={error} onRetry={load} />;

  return (
    <View style={{ flex: 1 }}>
      <View style={{ padding: 10 }}>
        <Button title="Crear producto" onPress={() => router.push("/create")} />
      </View>

      <FlatList
        data={data}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={{ padding: 10 }}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={load} />}
        renderItem={({ item }) => (
          <ProductCard product={item} onPress={() => router.push(`/detail?id=${item.id}`)} />
        )}
      />
    </View>
  );
}


