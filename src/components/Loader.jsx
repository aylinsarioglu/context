import React from 'react'
import {View,ActivityIndicator, StyleSheet } from 'react-native';

const Loader = () => {
  return (
    <View style={styles.loading}>
      <ActivityIndicator size={"large"} color={"#000"} />
    </View>
  );
};

export default Loader;

const styles = StyleSheet.create({
     loading:{
        flex:1,
        justifyContent:"center",
        alignItems:"center"
     }
});


