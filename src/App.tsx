import SignupForm from './Form-Validation/Signup-Form';
import LoginForm from './Form-Validation/Login-Form';
import Home from './Form-Validation/Home'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
export default function App() {
  return (
    <>
      <BrowserRouter basename="/Form-Validation-Zod/">
        <Routes>
          <Route path="/" element={<SignupForm />} />
          <Route path="/login" element={<LoginForm />} />
          <Route path="/home" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}
