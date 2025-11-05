import React, { useState, useEffect } from 'react';
import { View, Text, FlatList } from 'react-native';
import axios from 'axios';
import API_URL from './config';

export default function UserListPage(){
    const [users, setUsers] = useState([]);

    useEffect(() => {
        let mounted = true;
        axios.get(`${API_URL}/registration/api/registration`)
        .then(res => {
            if (mounted) setUsers(res.data || []);
        })
        .catch(err => {
            console.error(err);
        });
        return () => { mounted = false; };
    }, []);

    return(
        <View style={{ padding: 16 }}>
            <Text style={{ fontSize: 18, marginBottom: 8 }}>Registered Users:</Text>
            <FlatList
                data={users}
                keyExtractor={(item) => (item.id ? String(item.id) : (item.email || JSON.stringify(item)))}
                renderItem={({ item }) => (
                    <View style={{ paddingVertical: 8, borderBottomWidth: 1, borderColor: '#eee' }}>
                        <Text>Firstname: {item.first_name}</Text>
                        <Text>Lastname: {item.last_name}</Text>
                        <Text>Email: {item.email}</Text>
                    </View>
                )}
                ListEmptyComponent={<Text>No users found</Text>}
            />
        </View>
    )
}
