import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';

const AgentPortal = () => {
  // Agent-specific features: Cash-in/Cash-out, Liquidity Management [cite: 94, 100]
  // Offline transaction logging via USSD/SMS sync [cite: 87, 417]

  return (
    <ScrollView className="flex-1 bg-gray-100 p-4">
      <View className="bg-blue-600 p-6 rounded-xl mb-6">
        <Text className="text-white text-lg">Agent Float Balance</Text>
        <Text className="text-white text-3xl font-bold">ZAR 25,000.00</Text>
      </View>

      <View className="flex-row justify-between mb-6">
        <TouchableOpacity className="bg-white p-4 rounded-lg w-[48%] items-center shadow-sm">
          <Text className="font-semibold">Cash In</Text>
        </TouchableOpacity>
        <TouchableOpacity className="bg-white p-4 rounded-lg w-[48%] items-center shadow-sm">
          <Text className="font-semibold">Cash Out</Text>
        </TouchableOpacity>
      </View>

      <View className="bg-white p-4 rounded-lg shadow-sm">
        <Text className="text-gray-500 mb-4 font-bold">Recent Commissions</Text>
        {/* List of recent agent transactions and earnings */}
        <View className="border-b border-gray-100 py-2">
          <Text className="text-sm">KYC Verification - User #4421</Text>
          <Text className="text-green-600 font-bold">+ ZAR 50.00</Text>
        </View>
      </View>
    </ScrollView>
  );
};

export default AgentPortal;
