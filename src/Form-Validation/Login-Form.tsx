import { useForm } from 'react-hook-form';
import { useNavigate,Link } from 'react-router-dom';
import axios from 'axios';

type LoginType = {
  email: string;
  password: string;
};

export default function LoginForm() {
  const { register, handleSubmit, reset } = useForm<LoginType>();
  const navigate = useNavigate();

  // const onSubmit = (data: LoginType) => {
  //   const users = JSON.parse(localStorage.getItem('users') || '[]').filter(Boolean);

  //   const validUser = users.find(
  //     (user: LoginType) =>
  //       user.email === data.email && user.password === data.password
  //   );

  //   if (validUser) {
  //     // ✅ Save logged-in user
  //     localStorage.setItem('currentUser', JSON.stringify(validUser));
      
  //     alert('Login successful');
  //     navigate('/home'); // redirect to homepage
  //   } else {
  //     // check if email exists
  //     const userExists = users.find((user: LoginType) => user.email === data.email);

  //     if (!userExists) {
  //       alert('User not found. Please sign up.');
  //     } else {
  //       alert('Incorrect password');
  //     }
  //     reset();
  //   }
  // };

  const onSubmit = async (data: LoginType) => {
    try {
      // Check if email exists
      const { data: users } = await axios.get(
        `http://localhost:3000/users?email=${data.email}`
      );

      if (users.length === 0) {
        alert('User not found. Please sign up.');
        reset();
        return;
      }

      const user = users[0];

      // Check password
      if (user.password !== data.password) {
        alert('Incorrect password');
        // reset();
        return;
      }

      // Save logged in user
      localStorage.setItem('currentUser', JSON.stringify(user));

      alert('Login successful');
      navigate('/home');
    } catch (error) {
      console.error(error);
      alert('Something went wrong');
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
      <Link to="/" >Sign Up</Link>
    </form>
  );
}