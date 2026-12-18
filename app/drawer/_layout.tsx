import LogoutConfirmModal from '@/components/Modals/LogoutConfirmModal';
import { logout } from '@/store/authSlice';
import { closeNotifications } from '@/utils/notificationEvents';
import React, { useState } from 'react';
import { View, StyleSheet, SafeAreaView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { createStackNavigator, CardStyleInterpolators } from '@react-navigation/stack';
import Sidebar from './Sidebar';
import Home from '../home';
import Classes from '../staffroom';
import ClassDetail from '../class-detail';
import Analytics from '../analytics';
import Profile from '../profile';
import Logout from '../logout';
import Feedback from '../feedback';
import LiveMonitoring from '../live-monitoring';
import Calendar from '../calendar';
import PrepClass from '@/components/PrepClass/PrepClass';
import QuizView from '@/components/PrepClass/quiz/QuizView';
import { PaperProvider } from 'react-native-paper';
import { useDispatch } from 'react-redux';

const Stack = createStackNavigator();

export default function App() {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch<any>();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [currentRoute, setCurrentRoute] = useState('Home');

  return (
    <PaperProvider>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          <Sidebar
            navigation={navigation}
            currentRoute={currentRoute}
            onLogoutPress={() => {
              closeNotifications();
              setShowLogoutModal(true);
            }}
          />
          <View style={styles.content}>
            <Stack.Navigator
              screenOptions={{
                headerShown: false,
                cardStyle: { backgroundColor: '#FAFAF8' },
              }}
              screenListeners={{
                state: (e) => {
                  const state = e.data.state;
                  const routeName = state?.routes?.[state.index]?.name;
                  if (routeName) setCurrentRoute(routeName);
                },
              }}
            >
              <Stack.Screen name="Home" component={Home} />
              <Stack.Screen name="Classes" component={Classes} />
              <Stack.Screen name="class-detail" component={ClassDetail} />
              <Stack.Screen name="Calendar" component={Calendar} />
              <Stack.Screen name="Analytics" component={Analytics} />
              <Stack.Screen name="Profile" component={Profile} />
              <Stack.Screen name="Logout" component={Logout} />
              <Stack.Screen
                name="Feedback"
                component={Feedback}
                options={{
                  cardStyleInterpolator: CardStyleInterpolators.forFadeFromCenter,
                }}
              />
              <Stack.Screen name="live-monitoring" component={LiveMonitoring} />
              <Stack.Screen name="prep-class" component={PrepClass} />
              <Stack.Screen name="quiz-view" component={QuizView} />
            </Stack.Navigator>
          </View>
          <LogoutConfirmModal
            visible={showLogoutModal}
            onCancel={() => setShowLogoutModal(false)}
            onConfirm={() => {
              setShowLogoutModal(false);
              dispatch(logout());
            }}
          />
        </View>
      </SafeAreaView>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FAFAF8' },
  container: { flex: 1, flexDirection: 'row', backgroundColor: '#FAFAF8' },
  content: { flex: 1, backgroundColor: '#FAFAF8' },
});
