import Ionicons from '@expo/vector-icons/Ionicons';
import React from 'react';
import { TouchableOpacity, View } from 'react-native';

const NotificationStatus = ({ status = false }: { status?: boolean }) => {
  return (
    <TouchableOpacity style={{ alignSelf: 'flex-start' }}>
      <View style={{ position: 'relative' }}>
        <Ionicons name="notifications" size={28} color="black" />

        {status && (
          <View
            style={{
              position: 'absolute',
              top: 2,
              right: 2,
              width: 9,
              height: 9,
              borderRadius: 4.5,
              backgroundColor: '#5F33E1',
            }}
          />
        )}
      </View>
    </TouchableOpacity>
  );
};

export default NotificationStatus;
