import { Stack } from 'expo-router';
import { SesionProvider } from '../../Componentes/SesionContext';

export default function RootLayout() {
  return (
    <SesionProvider>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: {
            backgroundColor: '#F5F7FA',
          },
        }}
      />
    </SesionProvider>
  );
}

