import React, {useState} from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  useColorScheme,
  ScrollView,
  FlatList,
} from 'react-native';

interface Todo {
  id: string;
  text: string;
}

function App(): React.JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputText, setInputText] = useState<string>('');

  const addTodo = () => {
    if (inputText.trim() === '') {
      return;
    }
    const newTodo: Todo = {
      id: Date.now().toString(),
      text: inputText.trim(),
    };
    setTodos([...todos, newTodo]);
    setInputText('');
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const backgroundStyle = {
    backgroundColor: isDarkMode ? '#1a1a1a' : '#f5f5f5',
    flex: 1,
  };

  const textColor = {
    color: isDarkMode ? '#ffffff' : '#000000',
  };

  const renderTodo = ({item}: {item: Todo}) => (
    <View
      style={[
        styles.todoItem,
        isDarkMode ? styles.todoItemDark : styles.todoItemLight,
      ]}>
      <Text style={[styles.todoText, textColor]}>{item.text}</Text>
      <TouchableOpacity
        style={[
          styles.deleteButton,
          isDarkMode ? styles.deleteButtonDark : styles.deleteButtonLight,
        ]}
        onPress={() => deleteTodo(item.id)}>
        <Text style={styles.deleteButtonText}>Delete</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={[backgroundStyle, styles.container]}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={backgroundStyle.backgroundColor}
      />
      <View style={styles.content}>
        <Text style={[styles.title, textColor]}>Todo List</Text>

        <View style={styles.inputContainer}>
          <TextInput
            style={[
              styles.input,
              isDarkMode ? styles.inputDark : styles.inputLight,
              textColor,
            ]}
            placeholder="Add a new todo..."
            placeholderTextColor={isDarkMode ? '#888' : '#999'}
            value={inputText}
            onChangeText={setInputText}
            onSubmitEditing={addTodo}
          />
          <TouchableOpacity
            style={[
              styles.addButton,
              isDarkMode ? styles.addButtonDark : styles.addButtonLight,
            ]}
            onPress={addTodo}>
            <Text style={styles.addButtonText}>Add</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.listContainer}>
          {todos.length === 0 ? (
            <Text style={[styles.emptyText, textColor]}>
              No todos yet. Add one above!
            </Text>
          ) : (
            <FlatList
              data={todos}
              renderItem={renderTodo}
              keyExtractor={item => item.id}
              showsVerticalScrollIndicator={false}
            />
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    gap: 10,
  },
  input: {
    flex: 1,
    height: 50,
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 16,
    borderWidth: 1,
  },
  inputLight: {
    backgroundColor: '#ffffff',
    borderColor: '#e0e0e0',
  },
  inputDark: {
    backgroundColor: '#2a2a2a',
    borderColor: '#444',
  },
  addButton: {
    paddingHorizontal: 25,
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButtonLight: {
    backgroundColor: '#2196F3',
  },
  addButtonDark: {
    backgroundColor: '#1976D2',
  },
  addButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  listContainer: {
    flex: 1,
  },
  todoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  todoItemLight: {
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  todoItemDark: {
    backgroundColor: '#2a2a2a',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  todoText: {
    flex: 1,
    fontSize: 16,
    marginRight: 10,
  },
  deleteButton: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 8,
  },
  deleteButtonLight: {
    backgroundColor: '#f44336',
  },
  deleteButtonDark: {
    backgroundColor: '#d32f2f',
  },
  deleteButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  emptyText: {
    textAlign: 'center',
    fontSize: 16,
    marginTop: 50,
    opacity: 0.6,
  },
});

export default App;
