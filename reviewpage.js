import React, { useState } from 'react';
import { View, Text, Button, Alert } from 'react-native';
import axios from 'axios';
import API_URL from './config';

export default function ReviewPage({ route, navigation }) {
  const formdata = route?.params?.formdata || {};
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!formdata.first_name || !formdata.email) {
      Alert.alert('Succesfull', 'Please submit.');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(
        `${API_URL}/registration/api/registration`,
        formdata
      );
      Alert.alert('Success', 'User registered successfully');
      navigation.goBack();
    } catch (error) {
      const msg = error?.response?.data
        ? JSON.stringify(error.response.data)
        : error?.message || 'Something went wrong';
      Alert.alert('Error', msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 8 }}>Review Information</Text>

      <Text>Firstname: {formdata.first_name ?? ''}</Text>
      <Text>Lastname: {formdata.last_name ?? ''}</Text>
      <Text>Email: {formdata.email ?? ''}</Text>
      <Text>Password: {formdata.password ?? ''}</Text>
      <Text>Gender: {formdata.gender ?? ''}</Text>

      <View style={{ marginTop: 12 }}>
        <Button title={loading ? 'Submitting...' : 'Confirm and Submit'} onPress={handleSubmit} disabled={loading} />
      </View>
      <View style={{ marginTop: 8 }}>
        <Button title="Go back to edit" onPress={() => navigation.goBack()} />
      </View>
    </View>
  );
}