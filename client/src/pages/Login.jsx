import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { loginUser } from '../redux/slices/userSlice'; 
import { useDispatch, useSelector } from 'react-redux';

const Login = () => {
  const { isAuth } = useSelector(state => state.user);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { register, handleSubmit, formState: { errors } } = useForm();

  useEffect(() => {
    if (isAuth) {
      navigate("/");
    }
  }, [isAuth, navigate]);

const onSubmit = (data) => {
    dispatch(loginUser(data));
  
  };
  console.log(errors);

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input type="text" placeholder="Name" {...register("Name", { required: true })} />
        <input type="email" placeholder="Email" {...register("Email", { required: true })} />
        <input type="password" placeholder="Password" {...register("Password", { required: true })} />

        <input type="submit" />
      </form>
    </div>
  );
};

export default Login;
