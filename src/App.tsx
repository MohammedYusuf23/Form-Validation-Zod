import SignupForm from './Form-Validation/Signup-Form';
import LoginForm from './Form-Validation/Login-Form';
import Home from './Form-Validation/Home'
import { HashRouter, Routes, Route } from 'react-router-dom';
export default function App() {
  return (
    <>
      <HashRouter basename="/Form-Validation-Zod/">
        <Routes>
          <Route path="/" element={<SignupForm />} />
          <Route path="/login" element={<LoginForm />} />
          <Route path="/home" element={<Home />} />
        </Routes>
      </HashRouter>
    </>
  );
}
