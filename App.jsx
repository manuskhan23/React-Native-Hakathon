/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { SafeAreaProvider } from 'react-native-safe-area-context';
import Stack_Navigation from './Navigation/index';

function App() {
  return (
    <SafeAreaProvider>
        <Stack_Navigation />
    </SafeAreaProvider>
  );
}

export default App;
