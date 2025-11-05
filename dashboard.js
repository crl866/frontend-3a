import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomePage from './homepage';
import RegisterPage from './registerpage';
import ReviewPage from './reviewpage';
import UserListPage from './userlistpage';

const Stack = createNativeStackNavigator();

export default function Dashboard() {
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="UserList">
                <Stack.Screen name="Home" component={HomePage} />
                <Stack.Screen name="Register" component={RegisterPage} />
                <Stack.Screen name="Review" component={ReviewPage} />
                <Stack.Screen name="UserList" component={UserListPage} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}
