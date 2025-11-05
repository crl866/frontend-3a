import React, { useState } from 'react';
import styles from './style';
import { View, Text, Button, TextInput } from 'react-native';

export default function RegisterPage({ navigation }) {
    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        email: '',
        password: '',
        gender: '',
    });

    const handleChange = (key, value) => {
        setFormData(prev => ({ ...prev, [key]: value }));
    };

    return (
        <View style={styles.container}>
            <Text style={{ fontSize: 18, marginBottom: 12 }}>User Registration</Text>

            <TextInput
                placeholder="First name"
                value={formData.first_name}
                onChangeText={text => handleChange('first_name', text)}
                style={{ width: '100%', padding: 8, marginBottom: 8, backgroundColor: '#fff' }}
            />

            <TextInput
                placeholder="Last name"
                value={formData.last_name}
                onChangeText={text => handleChange('last_name', text)}
                style={{ width: '100%', padding: 8, marginBottom: 8, backgroundColor: '#fff' }}
            />

            <TextInput
                placeholder="Email"
                value={formData.email}
                onChangeText={text => handleChange('email', text)}
                keyboardType="email-address"
                style={{ width: '100%', padding: 8, marginBottom: 8, backgroundColor: '#fff' }}
            />

            <TextInput
                placeholder="Password"
                value={formData.password}
                onChangeText={text => handleChange('password', text)}
                secureTextEntry
                style={{ width: '100%', padding: 8, marginBottom: 8, backgroundColor: '#fff' }}
            />

            <TextInput
                placeholder="Gender"
                value={formData.gender}
                onChangeText={text => handleChange('gender', text)}
                style={{ width: '100%', padding: 8, marginBottom: 12, backgroundColor: '#fff' }}
            />

            <Button title="Review and Submit" onPress={() => navigation.navigate('Review', { formdata: formData })} />
        </View>
    );
}