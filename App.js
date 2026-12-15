import { StyleSheet, View } from 'react-native';
import { PaperProvider } from 'react-native-paper';
import ProductContainer from './Screens/Product/ProductContainer';
import { NavigationContainer } from '@react-navigation/native';
import Header from './Screens/Shared/Header';
import Main from './Navigators/Main';
import { Provider } from 'react-redux';
import store from './Redux/store';
import Toast from 'react-native-toast-message';
import DrawerNavigator from './Navigators/DrawerNavigator';

export default function App() {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <PaperProvider>

          <Header />
          {/* <ProductContainer /> */}
          {/* <Main /> */}
          <DrawerNavigator />
        </PaperProvider>
      </NavigationContainer>
      <Toast />
    </Provider>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
