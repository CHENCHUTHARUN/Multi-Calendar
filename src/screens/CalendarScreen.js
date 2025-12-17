import { useEffect, useState } from 'react';
import { Button, FlatList, Text, View } from 'react-native';
import { Calendar } from 'react-native-calendars';
import CreateEventScreen from './CreateEventScreen';

export default function CalendarScreen() {
  const [events, setEvents] = useState([]);
  const [selectedDate, setSelectedDate] = useState('');
  const [showCreate, setShowCreate] = useState(false);

  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    setSelectedDate(today);
  }, []);

  const addEvent = ({ title, date }) => {
    const eventDate = date.split('T')[0];

    setEvents((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        title,
        date: eventDate,
      },
    ]);

    setSelectedDate(eventDate);
    setShowCreate(false);
  };

  const filteredEvents = events.filter(
    (event) => event.date === selectedDate
  );

  if (showCreate) {
    return (
      <CreateEventScreen
        onSubmit={addEvent}
        onCancel={() => setShowCreate(false)}
      />
    );
  }

  return (
    <View style={{ flex: 1, paddingTop: 40 }}>
      <Calendar
        onDayPress={(day) => setSelectedDate(day.dateString)}
        markedDates={{
          [selectedDate]: { selected: true },
        }}
      />

      <Button title="Add Event" onPress={() => setShowCreate(true)} />

      <Text style={{ fontSize: 18, margin: 15 }}>Events</Text>

      {filteredEvents.length === 0 ? (
        <Text style={{ marginLeft: 15 }}>No events for this date</Text>
      ) : (
        <FlatList
          data={filteredEvents}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View
              style={{
                margin: 10,
                padding: 15,
                backgroundColor: '#E3F2FD',
                borderRadius: 10,
              }}
            >
              <Text style={{ fontSize: 16, fontWeight: 'bold' }}>
                📌 {item.title}
              </Text>
              <Text style={{ marginTop: 5 }}>📅 {item.date}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}
