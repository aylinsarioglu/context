import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useContext } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import UserListScreen from './UserListScreen';
import { UserContext } from '../context/UserContext';

const UserDetailScreen = () => {

  const navigation = useNavigation();

  // UserListScreen'den parametrelere erişemk için route'u çağırdık.
   const route = useRoute();

  //  route'un parametrelerine erişiyoruz.
  const {userId} = route.params

  // UserContext kullanıp userContexte abone olacağız.
  const {users} = useContext(UserContext);

  // user dizimiz içinde UserListScreen'den gönderdiğimiz ID parametresine sahip elemanı buluyoruz.
  const user = users.find(user => user.id === userId )

  console.log("KULLANICI BULUNDU:",user);



    return (
    <View style={styles.container}>
       <View style={styles.card}>
          <Text style={styles.title}>{user.name}</Text>
          <Text style={styles.info}>{user.email}</Text>
          <Text style={styles.info}>{user.phone}</Text>
          <TouchableOpacity
          style={styles.button}
          onPress={()=> navigation.navigate("Task",{userId})}
          >
            <Text style={styles.buttonText}>View Tasks</Text>
          </TouchableOpacity>
       </View>
    </View>
  );
};

export default UserDetailScreen;

const styles = StyleSheet.create({
  container:{
    flex:1,
    padding:20,
    backgroundColor:"#fff"
  },
  card:{
    backgroundColor:"#EEEDEB",
    padding: 20,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: {width:2, height:2},
    shadowOpacity: 0.2,
    shadowRadius:2,
  },
  title:{
    fontSize: 23,
    fontWeight:"bold",
    marginBottom:10,

  },
  info:{
    fontSize: 15,
    marginBottom:5,
  },
  button:{
    backgroundColor:"rgb(63,185,255)",
    width:"40%",
    padding:10,
    borderRadius:10,
    shadowColor: "#000",
    shadowOffset: {width:2, height:2},
    shadowOpacity: 0.2,
    shadowRadius:2,
  },
  buttonText: {
    textAlign: "center",
    color: "white",
    fontSize: 15,
    fontWeight: "600"
  }
});