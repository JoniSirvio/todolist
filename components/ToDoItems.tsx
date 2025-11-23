import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

interface TodoItemProps {
    id: string;
    title: string;
    completed: boolean;
    toggleComplete: (id: string) => void;
  }


export default function TodoItem ({
    id,
    title,
    completed,
    toggleComplete,
}: TodoItemProps) {
    return (
        <Pressable onPress={() => toggleComplete(id)}>
        <View style={styles.rowFront}>
          <Text style={completed ? styles.completedText : undefined}>
            {title}</Text>
        </View>
      </Pressable>
    )
}

const styles = StyleSheet.create({
    rowFront: { 
      borderBottomWidth: 1,
      borderBottomColor: '#fff',
      padding: 16,
    },
    completedText: {
      textDecorationLine: 'line-through',
    },
  });