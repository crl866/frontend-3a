import React from 'react';
import { View, Text, Button } from 'react-native';

export default function Homepage({ navigation }) {
    return (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ fontSize: 18, marginBottom: 12 }}>Homepage</Text>

            <Button title="Register" onPress={() => navigation.navigate('Register')} />
        </View>
    );
}