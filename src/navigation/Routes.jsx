import {createNativeStackNavigator} from '@react-navigation/native-stack';
import UserListScreen from '../screens/UserListScreen';
import { SCREEN} from '../utils/routes';
import UserDetailScreen from '../screens/UserDetailScreen';
import TaskScreen from '../screens/TaskScreen';

const {USERDETAILS, USERLIST, TASK} = SCREEN;

const Stack = createNativeStackNavigator();
const Routes = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name={USERLIST} component={UserListScreen} />
      <Stack.Screen name={USERDETAILS} component={UserDetailScreen} />
      <Stack.Screen name={TASK} component={TaskScreen} />
    </Stack.Navigator>
  );
};

export default Routes;
