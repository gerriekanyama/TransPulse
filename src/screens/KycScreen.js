import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';

const KycScreen = () => {
  // Workflow: Document Upload (SA ID, NIN, BVN) [cite: 94, 95]
  // Integration with Home Affairs and CIPC [cite: 95, 99]
  return (
    <ScrollView className="flex-1 bg-white p-6">
      <Text className="text-2xl font-bold mb-2">Identity Verification</Text>
      <Text className="text-gray-600 mb-8">
        Complete your FICA compliance to unlock higher transaction limits. [cite: 48, 92, 422]
      </Text>

      <View className="space-y-4">
        <TouchableOpacity className="border-2 border-dashed border-gray-300 p-8 rounded-xl items-center">
          <Text className="text-blue-600 font-semibold">Upload South African ID or NIN</Text>
          <Text className="text-xs text-gray-400 mt-2">[cite: 43, 161]</Text>
        </TouchableOpacity>

        <TouchableOpacity className="border-2 border-dashed border-gray-300 p-8 rounded-xl items-center">
          <Text className="text-blue-600 font-semibold">Take a Selfie (Liveness Check)</Text>
        </TouchableOpacity>

        <TouchableOpacity className="border-2 border-dashed border-gray-300 p-8 rounded-xl items-center">
          <Text className="text-blue-600 font-semibold">Proof of Residence</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity 
        className="bg-blue-600 p-4 rounded-lg mt-10 items-center"
        onPress={() => console.log('Submit for verification')}
      >
        <Text className="text-white font-bold text-lg">Submit Verification</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default KycScreen;