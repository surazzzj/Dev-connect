import AppRoutes from "./routes/AppRoutes";
import { AuthProvider } from "./context/AuthContext";
import AppProvider from "./context/AppContext";
import { FollowProvider } from "./context/FollowContext";

function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <FollowProvider>
          <AppRoutes />
        </FollowProvider>
      </AppProvider>
    </AuthProvider>
  );
}

export default App;
