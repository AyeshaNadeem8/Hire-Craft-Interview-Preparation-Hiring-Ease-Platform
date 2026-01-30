// import React from 'react';
// import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import { AuthProvider } from './context/AuthContext';
// import Welcome from './pages/Welcome';
// import Login from './pages/Login';
// import Register from './pages/Register';
// import ActivateAccount from './pages/ActivateAccount';
// import ForgotPassword from './pages/ForgotPassword';
// import ResetPassword from './pages/ResetPassword';
// import Dashboard from './pages/dashboard';


// export default function App() {
// 	const { isAuthenticated } = useAuth();
// 	return (
// 		<AuthProvider>
// 			<BrowserRouter>
// 				<Routes>
// 					<Route path="/" element={<Welcome />} />
// 					<Route path="/login" element={<Login />} />
// 					<Route path="/register" element={<Register />} />
// 					<Route path="/activate" element={<ActivateAccount />} />
// 					<Route path="/forgot-password" element={<ForgotPassword />} />
// 					<Route path="/reset-password" element={<ResetPassword />} />
// 					{/* <Route path="/dashboard" element={<Dashboard />} /> */}
// 					<Route
//             path="/dashboard"
//             element={
//               isAuthenticated ? <Dashboard /> : <Navigate to="/login" />
//             }
//           />
// 				</Routes>
				
// 			</BrowserRouter>
// 		</AuthProvider>
		
// 	);
	
// }
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Welcome from './pages/Welcome';
import Login from './pages/Login';
import Register from './pages/Register';
import ActivateAccount from './pages/ActivateAccount';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import Dashboard from './pages/dashboard';

function AppRoutes() {
  const { isAuthenticated } = useAuth(); // get auth state

  return (
    <Routes>
      <Route path="/" element={<Welcome />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/activate" element={<ActivateAccount />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route
        path="/dashboard"
        element={
          isAuthenticated ? <Dashboard /> : <Navigate to="/login" />
        }
      />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}
