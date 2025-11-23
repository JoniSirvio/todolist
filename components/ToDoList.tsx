import React from 'react';
import { Text, FlatList, StyleSheet } from 'react-native';
import TodoItem from './ToDoItems'; 

interface TodoItem {
    id: string;
    title: string;
    completed: boolean;
}


interface ToDoListProps {
    todoItems: TodoItem[];
    toggleComplete: (id: string) => void;
}

export default function ToDoList({ todoItems, toggleComplete }: ToDoListProps) {
    return (
        <FlatList
          data={todoItems}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <TodoItem
              id={item.id}
              title={item.title}
              completed={item.completed}
              toggleComplete={toggleComplete}
            />
          )}
        />
    )
}

