// Exercise3A
import React from "react";
import {View, Text, StyleSheet} from 'react-native';

const styles = StyleSheet.create({
    parent: {
        flexDirection: 'row',
        backgroundColor: '#F5fcff',
        borderColor: '#0099AA',
        borderWidth: 5
    },
    child1: {
        borderWidth: 2,
        textAlign: 'center',
        fontSize: 24,
        backgroundColor: "powderblue"
    },
    child2: {
        borderWidth: 2,
        textAlign: 'center',
        fontSize: 24,
        backgroundColor: "skyblue"
    },
    child3: {
        borderWidth: 2,
        textAlign: 'center',
        fontSize: 24,
        backgroundColor: "steelblue"
    }
})

const Exercise3A = () => {
    return (
        <View style={styles.parent}>
            <Text style={styles.child1}>Child One</Text>
            <Text style={styles.child2}>Child Two</Text>
            <Text style={styles.child3}>Child Three</Text>
        </View>
    );
};

export default Exercise3A;

