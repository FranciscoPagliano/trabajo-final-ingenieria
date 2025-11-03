import { useState } from 'react';
import { Button, ScrollView, TextInput } from 'react-native';

export default function ProductForm({ initial={}, onSubmit, submitLabel }) {
  const [title, setTitle] = useState(initial.title || '');
  const [price, setPrice] = useState(String(initial.price || ''));
  const [description, setDescription] = useState(initial.description || '');
  const [category, setCategory] = useState(initial.category || '');
  const [image, setImage] = useState(initial.image || '');

  const handleSubmit = () => {
    onSubmit({ title, price: Number(price), description, category, image });
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 15, gap: 10 }}>
      <TextInput placeholder="Título" value={title} onChangeText={setTitle} style={{ borderWidth:1, padding:10 }} />
      <TextInput placeholder="Precio" value={price} onChangeText={setPrice} keyboardType="numeric" style={{ borderWidth:1, padding:10 }} />
      <TextInput placeholder="Categoría" value={category} onChangeText={setCategory} style={{ borderWidth:1, padding:10 }} />
      <TextInput placeholder="Imagen (URL)" value={image} onChangeText={setImage} style={{ borderWidth:1, padding:10 }} />
      <TextInput placeholder="Descripción" value={description} onChangeText={setDescription} multiline style={{ borderWidth:1, padding:10, height:100 }} />
      <Button title={submitLabel} onPress={handleSubmit} />
    </ScrollView>
  );
}
