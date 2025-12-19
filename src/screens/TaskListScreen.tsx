import React, { useEffect } from 'react';
import { View, FlatList, Button, StyleSheet } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import NetInfo from '@react-native-community/netinfo';
import { useAppDispatch, useAppSelector } from '../app/store';
import TaskItem from '../components/TaskItem';
import { syncPendingTasks } from '../features/tasks/taskThunks';
import { RootStackParamList } from '../navigation/AppNavigator';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function TaskListScreen() {
  const tasks = useAppSelector((state) => state.tasks.tasks);
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp>();

  useFocusEffect(
    React.useCallback(() => {
      const checkAndSync = async () => {
        const netInfo = await NetInfo.fetch();
        if (netInfo.isConnected) {
          dispatch(syncPendingTasks());
        }
      };
      checkAndSync();
    }, [dispatch])
  );

  return (
    <View style={styles.container}>
      <Button
        title="Add Task"
        onPress={() => navigation.navigate('TaskForm')}
      />
      <Button title="Retry Sync" onPress={() => dispatch(syncPendingTasks())} />
      <FlatList
        data={tasks}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <TaskItem task={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
});
