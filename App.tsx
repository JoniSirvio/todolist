import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, FlatList, TextInput, Button, Pressable } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import TodoItem from './components/ToDoItems';
import AddTodo from './components/AddToDo';
import { useTodos } from './hooks/useTodos';
import ToDoList from './components/ToDoList';

export default function App() {
const {todoItems, addTodoItem, toggleComplete} = useTodos();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Todo List</Text>
      <AddTodo onAdd={addTodoItem} />
      <ToDoList todoItems={todoItems} toggleComplete={toggleComplete} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
});
