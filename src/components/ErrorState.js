import { Button, Text, View } from 'react-native';

export default function ErrorState({ message, onRetry }) {
  return (
    <View style={{ flex:1, justifyContent:'center', alignItems:'center', padding:20 }}>
      <Text>{message || "Ocurrió un error"}</Text>
      {onRetry && <Button title="Reintentar" onPress={onRetry} />}
    </View>
  );
}
