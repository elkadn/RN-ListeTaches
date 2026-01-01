import { useEffect, useState } from "react";
import axios from "axios";
import { FlatList, View, Text } from "react-native";

export default function TasksScreen() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const URL = "https://jsonplaceholder.typicode.com/todos";

  const getTasks = async () => {
    try {
      const response = await axios.get(URL);
      setTasks(response.data);
    } catch (err) {
      setError(err);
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
      {error && <Text>Une erreur est survenue : {error.message}</Text>}

      <Text>Liste des tâches</Text>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View>
            <Text>{item.title}</Text>
            <Text>{item.completed ? "✔️" : "❌"}</Text>
          </View>
        )}
      />
    </View>
  );
}
