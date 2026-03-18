import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#fff", //mudar as cores do rodapé
        tabBarInactiveTintColor: "#c5c5c5", //mudar as cores do rodapé
        headerShown: false, // vai tirar o cabeçalho da tela
        tabBarStyle: {
          backgroundColor: "#121936", // estilo da minha tab bar
        },
      }}
    >
      <Tabs.Screen //Colocar os botões no rodapé
        name="dashboard" //nome da tela
        options={{ // onde vai aparecer info pros clientes
          title: "filmes",
          tabBarLabel: "Filmes", //label dos titulos
          tabBarIcon: ({ color, size }) => ( //onde coloca os icones dos botoes
            <MaterialCommunityIcons name="movie" color={color} size={size} /> // do tipo materialcommunity
          ),
        }}
      />
      <Tabs.Screen 
        name="perfil"
        options={{
          title: "perfil",
          tabBarLabel: "Perfil",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons
              name="account-circle"
              color={color}
              size={size}
            />
          ),
        }}
      />
      <Tabs.Screen //Colocar os botões no rodapé
        name="posts" //nome da tela
        options={{ // onde vai aparecer info pros clientes
          title: "filmes",
          tabBarLabel: "Filmes", //label dos titulos
          tabBarIcon: ({ color, size }) => ( //onde coloca os icones dos botoes
            <MaterialCommunityIcons name="movie" color={color} size={size} /> // do tipo materialcommunity
          ),
        }}
      />
    </Tabs>
  );
}
