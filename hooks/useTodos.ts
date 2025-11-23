import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface TodoItem {
    id: string;
    title: string;
    completed: boolean;
  }
  
  const STORAGE_KEY = 'TODO_ITEMS';
  
  export function useTodos() {
    const [todoItems, setTodoItems] = useState<TodoItem[]>([]);
  
    useEffect(() => {
      (async () => {
        try {
          const json = await AsyncStorage.getItem(STORAGE_KEY);
          if (json) setTodoItems(JSON.parse(json));
        } catch (e) {
          console.error('Failed to load todo items', e);
        }
      })();
    }, []);
  
    useEffect(() => {
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(todoItems));
    }, [todoItems]);
  
    const addTodoItem = (title: string) => {
      setTodoItems(prev => [
        ...prev,
        { id: Date.now().toString(), title, completed: false },
      ]);
    };
  
    const toggleComplete = (id: string) => {
      setTodoItems(prev =>
        prev.map(item =>
          item.id === id ? { ...item, completed: !item.completed } : item
        )
      );
    }

    return {
      todoItems,
      addTodoItem,
      toggleComplete,
    };
}