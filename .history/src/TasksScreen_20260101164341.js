import { useEffect, useState } from "react";
import axios from "axios";
import { FlatList, View } from "react-native";

export default function TasksScreen() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const URL = "https://jsonplaceholder.typicode.com/todos ";

  const getTasks = async () => {
    try {
      axios.get(URL).then((response) => {
        setTasks(response.data);
      });
    } catch (error) {
      setError(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getTasks();
  }, []);

  return (
    <View>
      {loading && <Text>Chargement...</Text>}
      {error && <Text>Une erreur est survenue: {error.message}</Text>}

      <Text>List des tâches</Text>
      <FlatList>
        data={tasks}
        keyExtractor={(item) => item.id.toString()}
        renderItem=
        {({ item }) => (
          <View>
            <Text>{item.title}</Text>
            <Text>{item.completed}</Text>
          </View>
        )}
      </FlatList>
    </View>
  );
}
