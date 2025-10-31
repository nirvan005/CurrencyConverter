import {
  FlatList,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  Vibration,
  View,
} from 'react-native';
import React, { useState } from 'react';
import { currencyByRupee } from './constants';
import CurrencyButton from '../components/CurrencyButton';
import Snackbar from 'react-native-snackbar';
import { SafeAreaView } from 'react-native-safe-area-context';
export default function App() {
  const [fromRupee, setFromRupee] = useState(true);
  const [inputVal, setInputVal] = useState('');
  const [resultVal, setResultVal] = useState('');
  const [targetCurrency, setTargetCurrency] = useState<Currency>(
    currencyByRupee[0],
  );
  const buttonPress = (targetVal: Currency) => {
    Vibration.vibrate(50);
    if (!inputVal) {
      return Snackbar.show({
        text: 'Enter a value to convert',
        backgroundColor: '#EA7773',
        textColor: '#000000',
      });
    }
    const inputAmt = parseFloat(inputVal);
    if (!isNaN(inputAmt)) {
      const newVal =
        inputAmt * (fromRupee ? targetVal.value : 1 / targetVal.value);
      const res = `${fromRupee ? targetVal.symbol : '₹'} ${newVal.toFixed(2)}`;
      setResultVal(res);
      setTargetCurrency(targetVal);
    } else {
      return Snackbar.show({
        text: 'Not a valid number',
        backgroundColor: '#EA7773',
        textColor: '#000000',
      });
    }
  };
  return (
    <>
      <StatusBar barStyle="dark-content" />
      <View style={styles.container}>
        <View style={{ alignItems: 'center', marginTop: 40 }}>
          <Text style={{ fontSize: 34, fontWeight: 'bold' }}>
            Currency Converter
          </Text>
        </View>
        <View style={styles.topContainer}>
          <View style={styles.rupeesContainer}>
            <Text style={styles.rupee}>
              {fromRupee ? '₹' : targetCurrency.symbol}
            </Text>
            <TextInput
              maxLength={14}
              value={inputVal}
              clearButtonMode="always"
              onChangeText={setInputVal}
              keyboardType="number-pad"
              placeholder="Enter amount.."
              style={styles.inputAmountField}
            />
            <TouchableOpacity
              onPress={() => {
                setFromRupee(!fromRupee);
                setResultVal('');
                setInputVal('');
              }}
            >
              <Text style={styles.swapButton}> Swap⇄ </Text>
            </TouchableOpacity>
          </View>
          {resultVal && <Text style={styles.resultTxt}>{resultVal}</Text>}
        </View>
        <View style={styles.bottomContainer}>
          <FlatList
            numColumns={3}
            data={currencyByRupee}
            keyExtractor={item => item.name}
            renderItem={({ item }) => (
              <Pressable
                style={[
                  styles.button,
                  targetCurrency.name === item.name && styles.selected,
                ]}
                onPress={() => buttonPress(item)}
              >
                <CurrencyButton flag={item.flag} name={item.name} />
              </Pressable>
            )}
          />
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#cfd8f3ff',
  },
  topContainer: {
    flex: 1,
    marginLeft: 30,
    marginTop: 40,
  },
  resultTxt: {
    fontSize: 32,
    color: '#2f8505ff',
    fontWeight: '800',
    marginTop: 30,
    marginLeft: 10,
  },
  swapButton: {
    fontSize: 22,
    marginLeft: 10,
    backgroundColor: '#82ee8bff',
    borderRadius: 10,
    borderColor: '#000000',
    borderWidth: 1,
  },
  rupee: {
    marginRight: 8,

    fontSize: 22,
    color: '#000000',
    fontWeight: '800',
  },
  rupeesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  inputAmountField: {
    height: 40,
    width: 200,
    padding: 8,
    borderWidth: 1,
    borderRadius: 4,
    backgroundColor: '#FFFFFF',
  },
  bottomContainer: {
    flex: 3,
  },
  button: {
    flex: 1,

    margin: 12,
    height: 60,

    borderRadius: 12,
    backgroundColor: '#fff',
    elevation: 2,
    shadowOffset: {
      width: 1,
      height: 1,
    },
    shadowColor: '#333',
    shadowOpacity: 0.1,
    shadowRadius: 1,
  },
  selected: {
    backgroundColor: '#ffeaa7',
  },
});
