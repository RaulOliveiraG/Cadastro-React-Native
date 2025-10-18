import { useNavigation } from '@react-navigation/native';
import React, { useState, useContext } from 'react';
import { Text, View, TextInput, StyleSheet } from 'react-native';
import { ListItem, Avatar, Icon, Button } from 'react-native-elements';
import UsersContext from '../context/UsersContext'


export default ({route}) => {
    const navigation = useNavigation();
     const [user,setUser] = useState(route.params ? route.params : {});
     const {dispatch} = useContext(UsersContext);
    return(
        <View style={styles.form}>
            <Text>Nome</Text>
            <TextInput
                style={styles.input}
                onChangeText={name => setUser({...user, name})} //pega o usuario atual e sobreescreve o nome
                placeholder="Informe o nome"
                value={user.name}
            />
            <Text>Email</Text>
            <TextInput
                style={styles.input}
                onChangeText={email => setUser({...user, email})} 
                placeholder="Informe o email"
                value={user.email}
            />
            <Text>URL Avatar</Text>
            <TextInput
                style={styles.input}
                onChangeText={avatarUrl => setUser({...user, avatarUrl})} 
                placeholder="Informe a URL do avatar"
                value={user.avatarUrl}
            />
            <Button
                title="Salvar"
                onPress={() => {
                    dispatch({
                        type: user.id ? 'updateUser' : 'createUser',
                        payload: user,
                    })
                    navigation.goBack();
                }}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    form: {
        padding: 12
    },
    input: {
        height: 40,
        borderColor: 'gray',
        borderWidth: 1,
        marginBottom: 10,
        paddingLeft: 5
    }
})