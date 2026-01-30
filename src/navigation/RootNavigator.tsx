import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import { colors, typography } from "../theme";
import { RootStackParamList, TabParamList } from "./types";
import { HomeScreen } from "../screens/HomeScreen";
import { TimelineScreen } from "../screens/TimelineScreen";
import { SettingsScreen } from "../screens/SettingsScreen";
import { CreateEntryScreen } from "../screens/CreateEntryScreen";
import { EntryDetailScreen } from "../screens/EntryDetailScreen";
import { WalkModeScreen } from "../screens/WalkModeScreen";

const Tab = createBottomTabNavigator<TabParamList>();
const Stack = createNativeStackNavigator<RootStackParamList>();

const Tabs = () => (
  <Tab.Navigator
    screenOptions={{
      headerShown: false,
      tabBarStyle: {
        backgroundColor: colors.card,
        borderTopColor: colors.border,
        borderTopWidth: 1,
      },
      tabBarActiveTintColor: colors.text,
      tabBarInactiveTintColor: colors.textMuted,
      tabBarLabelStyle: {
        fontSize: typography.sizes.sm,
        fontWeight: typography.weights.medium,
      },
    }}>
    <Tab.Screen
      name='Home'
      component={HomeScreen}
      options={{
        title: "Home",
        tabBarIcon: ({ color, size }) => <Feather name='home' color={color} size={size} />,
      }}
    />
    <Tab.Screen
      name='Walk'
      component={WalkModeScreen}
      options={{
        title: "Walk",
        tabBarIcon: ({ color, size }) => <Feather name='activity' color={color} size={size} />,
      }}
    />
    <Tab.Screen
      name='Timeline'
      component={TimelineScreen}
      options={{
        title: "Timeline",
        tabBarIcon: ({ color, size }) => <Feather name='clock' color={color} size={size} />,
      }}
    />
    <Tab.Screen
      name='Settings'
      component={SettingsScreen}
      options={{
        title: "Settings",
        tabBarIcon: ({ color, size }) => <Feather name='settings' color={color} size={size} />,
      }}
    />
  </Tab.Navigator>
);

export const RootNavigator = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: { backgroundColor: colors.background },
      headerTintColor: colors.text,
      headerShadowVisible: false,
      contentStyle: { backgroundColor: colors.background },
    }}>
    <Stack.Screen name='Tabs' component={Tabs} options={{ headerShown: false }} />
    <Stack.Screen
      name='CreateEntry'
      component={CreateEntryScreen}
      options={{ title: "New entry", presentation: "modal" }}
    />
    <Stack.Screen name='EntryDetail' component={EntryDetailScreen} options={{ title: "Entry" }} />
  </Stack.Navigator>
);
