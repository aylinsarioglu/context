import {useContext} from 'react';
import {FlatList, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {UserContext} from '../context/UserContext';
import Loader from '../components/Loader';
import { SCREEN } from '../utils/routes';

const UserListScreen = ({navigation}) => {
  // useContext kullanarak Context'imizde tuttuğumuz verilere erişim sağlayabiliyoruz.

  // useContext'e parametre olarak hangi contextten veri çekeceğimizi belirtiyoruz.

  // * abone olmak için useContext hook'u kullanılır. useContext içerisine contextin verilerini getir.

  const {loading, error, users} = useContext(UserContext);

  return (
    <View style={{flex: 1}}>
      {loading ? (
        <Loader />
      ) : error ? (
        <Text>{error}</Text>
      ) : (
        <FlatList
          data={users}
          keyExtractor={item => item.id.toString()}
          renderItem={({item}) => (
            <TouchableOpacity onPress={
              // USERDETAILS sayfasına yönlendir ve tıklanan elementin ID'sini parametre olarak ver.
              ()=>navigation.navigate(SCREEN.USERDETAILS, {userId: item.id})
            }>
              <View style={styles.item}>
                <Text style={styles.title}>{item.name}</Text>
                <Text style={styles.subtitle}>{item.email}</Text>
              </View>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
};

export default UserListScreen;


const styles = StyleSheet.create({
  item:{
    padding:20,
    marginVertical:8,
    backgroundColor: "#fff",
    marginHorizontal: 16,
    borderRadius: 10,
    shadowColor:"#000",
    shadowOffset:{width:2, height:2},
    shadowOpacity:0.2,
    shadowRadius:2,
  },
  title:{
    fontSize:18,
    fontWeight:"bold",
  },
  subtitle:{
    fontSize:14,
    color:"#666",
    marginTop:5,
  },
});