// Main file : App.js
import React from 'react';
import {View, Text} from 'react-native';
import Exercise1 from "./ex1";
import Exercise2 from "./ex2";
import Exercise3A from "./ex3a"
import Exercise3B from "./ex3b";
import Exercise3C from "./ex3c";
import Exercise3D from "./ex3d";
import Exercise3E from "./ex3e";
import Exercise4 from "./ex4";


const MyApp = () => {
    return (
        <View style={{marginTop: 40, flex: 1}}>
            <Text style={{fontSize: 30}}>Lesson 7 exercises:</Text>
            {/*<Exercise1/>
            <Exercise2/>
            <Exercise3B/>
            <Exercise3C/>
            <Exercise3D/>
            <Exercise3E/>*/}
            <Exercise4/>

        </View>
    );
};

export default MyApp;

