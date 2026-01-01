import { useState } from "react";
import axios from "axios";

 export default function TasksScreen() {

    const [tasks, setTasks] = useState([])
    const [loading, setLoading] = useState(true)

    const URL = "https://jsonplaceholder.typicode.com/todos "

    const getTasks = async () => {
        try {
            axios.get(URL).then((response) => {
                setTasks(response.data)
                setLoading(false)
            })
        } catch (error) {
            console.error("Error fetching tasks:", error);
            setLoading(false);
        }finally {
            setLoading(false);
        }
    }


 }