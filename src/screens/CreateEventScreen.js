import { useState } from 'react';
import { Button, Text, TextInput, View } from 'react-native';

export default function CreateEventScreen({ onSubmit, onCancel }) {
  const [title, setTitle] = useState('');

  const handleSubmit = () => {
    if (!title.trim()) return;

    onSubmit({
      title,
      date: new Date().toISOString(),
    });
  };

  return (
    <View style={{ marginTop: 100, padding: 20 }}>
      <Text style={{ fontSize: 18, marginBottom: 10 }}>Create Event</Text>

      <TextInput
        placeholder="Event title"
        value={title}
        onChangeText={setTitle}
        style={{
          borderWidth: 1,
          padding: 10,
          marginBottom: 20,
          borderRadius: 5,
        }}
      />

      <Button title="Create Event" onPress={handleSubmit} />

      <View style={{ marginTop: 10 }}>
        <Button title="Cancel" color="gray" onPress={onCancel} />
      </View>
    </View>
  );
}
