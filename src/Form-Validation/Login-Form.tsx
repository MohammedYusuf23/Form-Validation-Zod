import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';

type LoginType = {
  email: string;
  password: string;
};

export default function LoginForm() {
  const { register, handleSubmit, reset } = useForm<LoginType>();
  const navigate = useNavigate();

  const onSubmit = (data: LoginType) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]').filter(Boolean);

    const validUser = users.find(
      (user: LoginType) =>
        user.email === data.email && user.password === data.password
    );

    if (validUser) {
      // ✅ Save logged-in user
      localStorage.setItem('currentUser', JSON.stringify(validUser));
      
      alert('Login successful');
      navigate('/home'); // redirect to homepage
    } else {
      // check if email exists
      const userExists = users.find((user: LoginType) => user.email === data.email);

      if (!userExists) {
        alert('User not found. Please sign up.');
      } else {
        alert('Incorrect password');
      }
      reset();
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h1>Login</h1>
      
      <label htmlFor="email">Email</label>
      <input type="email" placeholder="Email" {...register('email')} />

      <label htmlFor='password'>Password</label>
      <input type="password" placeholder="Password" {...register('password')} />

      <button>Login</button>
      <Link to="/">Signup</Link>
    </form>
  );
}