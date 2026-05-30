import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import './SignupForm.css';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Practice() {
  const schema = z
    .object({
      username: z.string('').nonempty('Username Is Required'),
      email: z.email('').nonempty('Email Is Required'),
      password: z
        .string('')
        .nonempty('Password Is Required')
        .min(3, 'Minimum Three Character Required '),
      confirmpassword: z.string('').nonempty('Confirm Password Is Required'),
    })
    .refine((data) => data.password === data.confirmpassword, {
      message: 'Passwords must match',
      path: ['confirmpassword'],
    });

  type formType = z.infer<typeof schema>;
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm<formType>({
    defaultValues: {
      username: '',
      password: '',
      confirmpassword: '',
      email: '',
    },
    resolver: zodResolver(schema),
  });

  const navigate = useNavigate();

  // const submit = (data: formType) => {
  //   // remove confirm password before saving
  //   const userData = {
  //     username: data.username,
  //     email: data.email,
  //     password: data.password,
  //   };

  //   // get existing users
  //   const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');

  //   // check if email already exists
  //   const userExists = existingUsers.find(
  //     (user: formType) => user.email === data.email
  //   );

  //   if (userExists) {
  //     alert('Email already exists. Please login.');
  //     return;
  //   }

  //   // save new user
  //   existingUsers.push(userData);
  //   localStorage.setItem('users', JSON.stringify(existingUsers));

  //   alert('Signup successful!');
  //   navigate('/login')
  //   reset();
  // };

  // save the data's in Json-Server

  const submit = async (data: formType) => {
    const userData = {
      username: data.username,
      email: data.email,
      password: data.password,
    };

    try {
      // Check email already exists
      const { data: users } = await axios.get(
        `http://localhost:3000/users?email=${data.email}`
      );

      if (users.length > 0) {
        alert('Email already exists');
        return;
      }

      // Save user
      await axios.post('http://localhost:3000/users', userData);

      alert('Signup Successful!');
      navigate('/login');
      reset();
    } catch (error) {
      console.error(error);
      alert('Something went wrong');
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit(submit)}>
        <h1>Signup Form</h1>

        <label htmlFor="username">Username</label>
        <input type="text" id="username" {...register('username')} />
        <p>{errors?.username?.message}</p>

        <label htmlFor="email">Email</label>
        <input type="email" id="email" {...register('email')} />
        <p>{errors?.email?.message}</p>

        <label htmlFor="password">Password</label>
        <input type="password" id="password" {...register('password')} />
        <p>{errors?.password?.message}</p>

        <label htmlFor="confirmpassword">Conform Password</label>
        <input
          type="password"
          id="confirmpassword"
          {...register('confirmpassword')}
        />
        <p>{errors?.confirmpassword?.message}</p>

        <button>Submit</button>
        <Link to="/login">Login</Link>
      </form>
    </div>
  );
}
