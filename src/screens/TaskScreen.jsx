import {
  StyleSheet,
  Text,
  View,
  FlatList,
  Button,
  TextInput,
} from 'react-native';
import React, {useContext} from 'react';
import {TaskContext} from '../context/TaskContext';
import Loader from '../components/Loader';

const TaskScreen = ({route}) => {
  const {
    tasks,
    loading,
    error,
    addTask,
    removeTask,
    newTaskTitle,
    setNewTaskTitle,
  } = useContext(TaskContext);

  return (
    <View style={{flex: 1, backgroundColor: 'white'}}>
      {loading ? (
        <Loader />
      ) : error ? (
        <Error />
      ) : (
        <>
          <FlatList
            data={tasks}
            keyExtractor={item => item.id.toString()}
            renderItem={({item}) => (
              <View style={styles.item}>
                <Text style={styles.title}>
                  {item.title.length > 20
                    ? item?.title.slice(0, 20) + '...'
                    : item?.title}
                </Text>
                <Button
                  title="Remove"
                  color={'red'}
                  onPress={() => removeTask(item.id)}
                />
              </View>
            )}
          />

          <View style={styles.inputContainer}>
            <TextInput
              value={newTaskTitle}
              onChange={setNewTaskTitle}
              style={styles.input}
            />
            <Button
              title="Add Task"
              onPress={() => {
                addTask(newTaskTitle || 'Yeni Task');
              }}
            />
          </View>
        </>
      )}
    </View>
  );
};

export default TaskScreen;

const styles = StyleSheet.create({
  item: {
    padding: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 8,
    marginHorizontal: 16,
    backgroundColor: '#2f3645',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: {width: 2, height: 2},
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  title: {
    color: '#fff',
    fontSize: 16,
  },
  inputContainer: {
    paddingHorizontal: 20,
    paddingVertical: 35,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 40,
    borderRadius: 10,
    shadowColor: '#000',
  },
  input: {
    borderWidth: 1,
    width: '75%',
    padding: 8,
    fontSize: 16,
    borderRadius: 5,
    borderColor: '#ccc',
  },
});
