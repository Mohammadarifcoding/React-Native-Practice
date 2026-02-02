import { getTasks } from '@/hooks/taskStorage';
import Ionicons from '@expo/vector-icons/Ionicons';
import React, { useEffect, useState } from 'react';
import { FlatList, Text, View } from 'react-native';
import TaskCard from './TaskCard';

const TaskCardList = () => {
  const [data, setData] = useState<any[]>([]);
  useEffect(() => {
    const getData = async () => {
      try {
        const value = await getTasks();
        console.log(value);
        setData(value);
      } catch (e) {
        setData([]);
      }
    };

    getData();
  }, []);
  return (
    <>
      {data.length === 0 ? (
        <View
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            paddingVertical: 20,
            paddingHorizontal: 24,
          }}
        >
          <View
            style={{
              width: 80,
              height: 80,
              borderRadius: 40,
              backgroundColor: '#EEF2FF',
              justifyContent: 'center',
              alignItems: 'center',
              marginBottom: 20,
            }}
          >
            <Ionicons name="clipboard-outline" size={36} color="#6366F1" />
          </View>

          <Text
            style={{
              fontSize: 18,
              fontWeight: '600',
              marginBottom: 8,
              color: '#111827',
            }}
          >
            No Tasks Yet
          </Text>

          <Text
            style={{
              fontSize: 14,
              color: '#6B7280',
              textAlign: 'center',
              marginBottom: 20,
            }}
          >
            Start by creating your first task and stay productive.
          </Text>
        </View>
      ) : (
        <FlatList
          data={data}
          horizontal
          keyExtractor={(task, _id) => _id.toString()}
          renderItem={({ item }) => <TaskCard data={item} />}
          contentContainerStyle={{ gap: 16 }}
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
        />
      )}
    </>
  );
};
export default TaskCardList;
