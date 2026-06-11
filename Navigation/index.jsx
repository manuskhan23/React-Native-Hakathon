import { createNativeStackNavigator }
from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } 
from '@react-navigation/native';
import React from 'react';
import { View } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

import SignupScreen 
from '../screens/SignupScreen';
import LoginScreen from '../screens/LoginScreen';
import DashboardScreen from '../screens/DashboardScreen';
import ProfileScreen from '../screens/ProfileScreen';
import ContactScreen from '../screens/ContactScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function Tab_Navigation() {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName;
                    if (route.name === 'Dashboard') iconName = focused ? 'home' : 'home-outline';
                    else if (route.name === 'Profile') iconName = focused ? 'person' : 'person-outline';
                    else if (route.name === 'Contact') iconName = focused ? 'call' : 'call-outline';
                    else if (route.name === 'Logout') iconName = 'log-out-outline';
                    
                    return <Icon name={iconName} size={size} color={color} />;
                },
                tabBarActiveTintColor: route.name === 'Logout' ? 'red' : '#007AFF',
                tabBarInactiveTintColor: route.name === 'logout' ? '#FF5252' : 'gray',
                headerShown: true,
                headerStyle: { backgroundColor: '#007AFF' },
                tabBarLabelStyle: {
                    fontWeight: route.name === 'Logout' ? 'bold' : '500',
                    fontSize: 12,
                    marginBottom: 4,
                },
                headerTintColor: '#fff',
                headerTitleAlign: 'center',
            })}
        >
            <Tab.Screen name="Dashboard" component={DashboardScreen} />
            <Tab.Screen name="Profile" component={ProfileScreen} />
            <Tab.Screen name="Contact" component={ContactScreen} />
            <Tab.Screen 
                name="Logout" 
                component={View} 
                listeners={({ navigation }) => ({
                    tabPress: (e) => {
                        e.preventDefault();
                        navigation.replace('login');
                    },
                })}
            />
        </Tab.Navigator>
    );
}

function Stack_Navigation() {
    return (
        <NavigationContainer>
            <Stack.Navigator
            initialRouteName="login"
            screenOptions={{ 
                headerShown: true
            }}
            >

                <Stack.Screen
                    name="login"
                    component={LoginScreen}
                    options={{
                        title: 'Login',
                        headerStyle: {
                            backgroundColor: '#007AFF'
                        },
                        headerTitleAlign: 'center',
                        headerTintColor: '#fff',
                        headerTitleStyle: {
                            fontWeight: 'bold',
                        },
                    }}
                />

                <Stack.Screen
                    name="signup"
                    component={SignupScreen}
                    options={{
                        title: 'Sign Up',
                        headerStyle: {
                            backgroundColor: '#007AFF'
                        },
                        headerTitleAlign: 'center',
                        headerTintColor: '#fff',
                        headerTitleStyle: {
                            fontWeight: 'bold',
                        },
                    }}
                />

                <Stack.Screen
                    name="MainTabs"
                    component={Tab_Navigation}
                    options={{ headerShown: false }}
                />

            </Stack.Navigator>
        </NavigationContainer>
    )
}

export default Stack_Navigation