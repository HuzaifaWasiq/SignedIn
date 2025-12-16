import { View, Text, ImageBackground, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Image } from 'react-native'
import React from 'react'
import { TextInput } from 'react-native'
import { useState } from 'react'

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState(' ');

    return (
        <ImageBackground source={require('./assets/imb.jpg')} style={styles.background}>
            <KeyboardAvoidingView
                behavior="height"
                style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            </KeyboardAvoidingView>
            <Image source={require('./assets/c1.jpg')} style={styles.c1} />
            <Image source={require('./assets/c2.jpg')} style={styles.c2} />
            <Image source={require('./assets/c3.jpg')} style={styles.c3} />

            <Text style={styles.text6}>Lets get you signed in!</Text>
            <View style={styles.box}>
                <Text style={styles.text}>Login</Text>
                <Text style={styles.text2}>EMAIL</Text>
                <View style={styles.rectangle}><TextInput style={styles.input} value={email} onChangeText={setEmail}></TextInput></View>
                <Text style={styles.text3}>PASSWORD</Text>
                <View style={styles.rectangle2}><TextInput style={styles.input} secureTextEntry value={password} onChangeText={setPassword}></TextInput></View>
                <Text style={styles.text4}>Forget password ?</Text>
                <Text style={styles.text5}>YOU DON’T HAVE AN ACCOUNT YET, Sign Up</Text>
                <TouchableOpacity style={styles.button}>
                    <Text style={styles.loginText}>Login</Text>
                </TouchableOpacity>


            </View></ImageBackground>
    )
}

export default Login

const styles = StyleSheet.create({
    c3: {
        position: 'absolute',
        width: 99,
        height: 99,
        left: 147,
        top: 200,
        borderRadius: 49.5, 
        backgroundColor: '#fff',
        elevation: 6,
    },

    c2: {
        position: 'absolute',
        width: 95,
        height: 95,
        left: 216,
        top: 120,
        borderRadius: 47.5,
        backgroundColor: '#fff',
        elevation: 6,
    },

    c1: {
        position: 'absolute',
        width: 108,
        height: 108,
        left: 89,
        top: 70,
        borderRadius: 54, 
        backgroundColor: '#fff',
        elevation: 6,
    },


    text6: {
        position: 'absolute',
        width: 191,
        height: 76,
        left: 106,
        top: 300,
        fontFamily: 'InstrumentSans-Bold',
        fontSize: 32,
        fontWeight: '700',
        lineHeight: 38,
        textAlign: 'center',
        color: '#FFFFFF',
    },
    input: {
        width: '100%',
        height: '100%',
        paddingHorizontal: 15,
        paddingVertical: 8,
        fontSize: 14,
        textAlignVertical: 'center',
    },

    button: {
        width: 330,
        height: 48,
        top: 280,

        borderRadius: 28,
        backgroundColor: '#8ACEF1',
        justifyContent: 'center',
        alignItems: 'center',
    },
    loginText: {
        color: '#fff',
        fontSize: 20,
        fontWeight: '600',
    },

    text5: {
        position: 'absolute',
        width: 283,
        height: 18,
        left: 20,
        top: 250,
        fontFamily: 'Kanit',
        fontWeight: '700',
        fontSize: 11,
        lineHeight: 12,
        textAlign: 'center',
        letterSpacing: 1.21,

        color: '#767676',
    },


    text4: {
        position: 'absolute',
        width: 283,
        height: 18,
        left: 20,
        top: 220,
        fontFamily: 'Kanit',
        fontStyle: 'normal',
        fontWeight: 700,
        fontSize: 12,
        lineHeight: 12,
        textAlign: 'center',
        letterSpacing: 12 * 0.11,
        color: '#767676',
    },



    rectangle: {
        position: 'absolute',
        width: 280,
        height: 45,
        left: 20,
        top: 95,
        borderRadius: 23,
        elevation: 4,
        backgroundColor: '#8ACEF1',
        justifyContent: 'center'

    },
    rectangle2: {
        position: 'absolute',
        width: 280,
        height: 45,
        left: 20,
        top: 160,
        borderRadius: 23,
        elevation: 4,
        backgroundColor: '#8ACEF1',
        justifyContent: 'center'
    },
    text: {
        position: 'absolute',
        width: 283,
        height: 30,
        top: 10,
        left: 15,
        opacity: 1,
        fontFamily: 'kanit',
        fontWeight: '700',
        fontStyle: 'Italic',
        fontSize: 24,
        lineHeight: 28,
        letterSpacing: 1.5,
        textAlign: 'center',
    },
    text3: {
        position: 'absolute',
        width: 300,
        height: 60,
        top: 145,
        left: 30,
        opacity: 1,
        fontFamily: 'kanit',
        fontWeight: '700',
        fontStyle: 'normal',
        fontSize: 16,
        lineHeight: 12,
        color: '#767676',

    },
    text2: {

        position: 'absolute',
        width: 283,
        height: 60,
        top: 80,
        left: 30,
        fontFamily: 'Kanit',
        fontStyle: 'normal',
        fontWeight: 700,
        fontSize: 16,
        lineHeight: 12,

        color: '#767676',


    },
    background: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    box: {
        position: 'absolute',

        width: 334,
        height: 330,
        opacity: 1,
        top: 400,
        left: 30,
        borderRadius: 30,
        backgroundColor: '#FFFFFF',


    }
})