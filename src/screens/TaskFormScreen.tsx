import React, { useState, useEffect } from 'react';
import { View, TextInput, Button, StyleSheet, Text, Alert } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import NetInfo from '@react-native-community/netinfo';
import { useAppDispatch, useAppSelector } from '../app/store';
import { addTask, updateTask } from '../features/tasks/taskSlice';
import { Task, SyncStatus } from '../features/tasks/taskTypes';
import { RootStackParamList } from '../navigation/AppNavigator';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type TaskFormRouteProp = RouteProp<RootStackParamList, 'TaskForm'>;

export default function TaskFormScreen() {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [titleError, setTitleError] = useState('');
  const [amountError, setAmountError] = useState('');
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<TaskFormRouteProp>();
  const tasks = useAppSelector((state) => state.tasks.tasks);

  const taskId = route.params?.taskId;
  const isEditing = !!taskId;

  useEffect(() => {
    if (taskId) {
      const task = tasks.find((t) => t.id === taskId);
      if (task) {
        setTitle(task.title);
        setAmount(task.amount.toString());
      }
    }
  }, [taskId, tasks]);


  const validateTitle = (text: string) => {
    setTitle(text);
    setTitleError('');
    
    if (text.trim() === '') {
      setTitleError('Title is required');
      return false;
    }
    
  
    if (/\d/.test(text)) {
      setTitleError('Title cannot contain numbers');
      return false;
    }
    
    return true;
  };

 
  const validateAmount = (text: string) => {
   
    const numericRegex = /^[0-9]*\.?[0-9]*$/;
    
    if (numericRegex.test(text) || text === '') {
      setAmount(text);
      setAmountError('');
      
      if (text.trim() === '') {
        setAmountError('Amount is required');
        return false;
      }
      
      const numValue = parseFloat(text);
      if (isNaN(numValue) || numValue <= 0) {
        setAmountError('Amount must be a valid number greater than 0');
        return false;
      }
      
      return true;
    } else {
     
      setAmountError('Amount can only contain numbers');
      return false;
    }
  };

  const handleSubmit = async () => {
 
    setTitleError('');
    setAmountError('');

  
    let isValid = true;
    if (!title.trim()) {
      setTitleError('Title is required');
      isValid = false;
    } else if (/\d/.test(title)) {
      setTitleError('Title cannot contain numbers');
      isValid = false;
    }

 
    if (!amount.trim()) {
      setAmountError('Amount is required');
      isValid = false;
    } else {
      const numValue = parseFloat(amount);
      if (isNaN(numValue) || numValue <= 0) {
        setAmountError('Amount must be a valid number greater than 0');
        isValid = false;
      }
    }

    if (!isValid) {
      return;
    }

  
    const netInfo = await NetInfo.fetch();
    const isConnected = netInfo.isConnected ?? false;
    const syncStatus: SyncStatus = isConnected ? 'SYNCED' : 'PENDING';

    if (isEditing && taskId) {
      const existingTask = tasks.find((t) => t.id === taskId);
      if (existingTask) {
        const updatedTask: Task = {
          ...existingTask,
          title: title.trim(),
          amount: parseFloat(amount),
          syncStatus: syncStatus,
        };
        dispatch(updateTask(updatedTask));
      }
    } else {
      const newTask: Task = {
        id: Date.now().toString(),
        title: title.trim(),
        amount: parseFloat(amount),
        createdAt: new Date().toISOString(),
        syncStatus: syncStatus,
      };
      dispatch(addTask(newTask));
    }
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <TextInput
          style={[styles.input, titleError && styles.inputError]}
          placeholder="Task Title"
          value={title}
          onChangeText={validateTitle}
          onBlur={() => {
            if (!title.trim()) {
              setTitleError('Title is required');
            } else if (/\d/.test(title)) {
              setTitleError('Title cannot contain numbers');
            }
          }}
        />
        {titleError ? <Text style={styles.errorText}>{titleError}</Text> : null}
      </View>

      <View style={styles.inputContainer}>
        <TextInput
          style={[styles.input, amountError && styles.inputError]}
          placeholder="Amount"
          value={amount}
          onChangeText={validateAmount}
          keyboardType="decimal-pad"
          onBlur={() => {
            if (!amount.trim()) {
              setAmountError('Amount is required');
            } else {
              const numValue = parseFloat(amount);
              if (isNaN(numValue) || numValue <= 0) {
                setAmountError('Amount must be a valid number greater than 0');
              }
            }
          }}
        />
        {amountError ? <Text style={styles.errorText}>{amountError}</Text> : null}
      </View>

      <Button
        title={isEditing ? 'Update Task' : 'Add Task'}
        onPress={handleSubmit}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  inputContainer: {
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 4,
    padding: 12,
    fontSize: 16,
  },
  inputError: {
    borderColor: '#f44336',
    borderWidth: 2,
  },
  errorText: {
    color: '#f44336',
    fontSize: 12,
    marginTop: 4,
    marginLeft: 4,
  },
});

