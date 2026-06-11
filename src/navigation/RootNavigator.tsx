import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Calendar, Home, User } from 'lucide-react-native';
import { Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { LoginScreen } from '../features/auth/screens/LoginScreen';
import { RegisterScreen } from '../features/auth/screens/RegisterScreen';
import { CheckoutSummaryScreen } from '../features/checkout/screens/CheckoutSummaryScreen';
import { ContractSignatureScreen } from '../features/checkout/screens/ContractSignatureScreen';
import { CustomerValidationScreen } from '../features/checkout/screens/CustomerValidationScreen';
import { IdentityCaptureScreen } from '../features/checkout/screens/IdentityCaptureScreen';
import { PaymentScreen } from '../features/checkout/screens/PaymentScreen';
import { ReservationSuccessScreen } from '../features/checkout/screens/ReservationSuccessScreen';
import { ValidationProcessingScreen } from '../features/checkout/screens/ValidationProcessingScreen';
import { ValidationSuccessScreen } from '../features/checkout/screens/ValidationSuccessScreen';
import { WelcomeScreen } from '../features/onboarding/screens/WelcomeScreen';
import { ProfileScreen } from '../features/profile/screens/ProfileScreen';
import { MyReservationsScreen } from '../features/reservations/screens/MyReservationsScreen';
import { ReservationDetailScreen } from '../features/reservations/screens/ReservationDetailScreen';
import { SearchReservationScreen } from '../features/search/screens/SearchReservationScreen';
import { VehicleDetailScreen } from '../features/vehicles/screens/VehicleDetailScreen';
import { VehicleListScreen } from '../features/vehicles/screens/VehicleListScreen';
import { HomeStackParamList, MainTabParamList, RootStackParamList } from './navigation.types';

const RootStack = createNativeStackNavigator<RootStackParamList>();
const HomeStack = createNativeStackNavigator<HomeStackParamList>();
const Tabs = createBottomTabNavigator<MainTabParamList>();

function HomeStackNavigator() {
  return (
    <HomeStack.Navigator screenOptions={{ headerShown: false }}>
      <HomeStack.Screen name="SearchReservation" component={SearchReservationScreen} />
      <HomeStack.Screen name="VehicleList" component={VehicleListScreen} />
      <HomeStack.Screen name="VehicleDetail" component={VehicleDetailScreen} />
      <HomeStack.Screen name="Login" component={LoginScreen} />
      <HomeStack.Screen name="Register" component={RegisterScreen} />
      <HomeStack.Screen name="CheckoutSummary" component={CheckoutSummaryScreen} />
      <HomeStack.Screen name="CustomerValidation" component={CustomerValidationScreen} />
      <HomeStack.Screen name="IdentityCapture" component={IdentityCaptureScreen} />
      <HomeStack.Screen name="ValidationProcessing" component={ValidationProcessingScreen} />
      <HomeStack.Screen name="ValidationSuccess" component={ValidationSuccessScreen} />
      <HomeStack.Screen name="Payment" component={PaymentScreen} />
      <HomeStack.Screen name="ContractSignature" component={ContractSignatureScreen} />
      <HomeStack.Screen name="ReservationSuccess" component={ReservationSuccessScreen} />
      <HomeStack.Screen name="ReservationDetail" component={ReservationDetailScreen} />
    </HomeStack.Navigator>
  );
}

function MainTabs() {
  const insets = useSafeAreaInsets();
  const tabBottomPadding =
    Platform.OS === 'android' ? Math.max(insets.bottom, 28) : Math.max(insets.bottom, 8);
  const tabBarHeight = Platform.OS === 'android' ? 56 + tabBottomPadding : 52 + tabBottomPadding;

  return (
    <Tabs.Navigator
      screenOptions={{
        headerShown: false,
        tabBarHideOnKeyboard: true,
        tabBarActiveTintColor: '#2563EB',
        tabBarInactiveTintColor: '#6B7280',
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
        tabBarItemStyle: {
          paddingTop: 4,
        },
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopColor: '#E5E7EB',
          borderTopWidth: 1,
          height: tabBarHeight,
          paddingBottom: tabBottomPadding,
          paddingTop: 4,
        },
      }}
    >
      <Tabs.Screen
        name="Inicio"
        component={HomeStackNavigator}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <Home color={color} size={22} strokeWidth={focused ? 2.6 : 2} />
          ),
        }}
      />
      <Tabs.Screen
        name="Reservas"
        component={MyReservationsScreen}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <Calendar color={color} size={22} strokeWidth={focused ? 2.6 : 2} />
          ),
        }}
      />
      <Tabs.Screen
        name="Perfil"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <User color={color} size={22} strokeWidth={focused ? 2.6 : 2} />
          ),
        }}
      />
    </Tabs.Navigator>
  );
}

export function RootNavigator() {
  return (
    <RootStack.Navigator screenOptions={{ headerShown: false }}>
      <RootStack.Screen name="Welcome" component={WelcomeScreen} />
      <RootStack.Screen name="MainTabs" component={MainTabs} />
    </RootStack.Navigator>
  );
}
