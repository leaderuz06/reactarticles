
import { icon } from "./constant";
import { Input } from "../ui";
import { useEffect, useState } from "react";
import { useSelector, useDispatch } from 'react-redux'
import { signUserFailure, signUserStart, signUserSuccess } from '../slice/auth';
import AuthService from "../service/auth";
import { ValidationError } from "./";
import { useNavigate } from "react-router-dom";
import { setItem } from "../helpers/persistance-storage";



function Login() {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch()
  const {isLoading, loggedIn} = useSelector(state => state.auth)
  const navigate = useNavigate()


  const loginHandler = async e => {
    e.preventDefault();
    dispatch(signUserStart())
    const user = {email, password}
    try {
      const response = await AuthService.userLogin(user)
      // setItem('token', response.user.token)
      dispatch(signUserSuccess(response.user))
      navigate('/')
    } catch (error) {
      dispatch(signUserFailure(error.response.data))
    }    
  }

  useEffect(() => {
    if(loggedIn){
      navigate('/')
    }
  }, [loggedIn])

  return (
    <div className={"container"}>
    <main className="form-signin w-25 m-auto">
      <form>
        <img className="mb-4" src={icon} alt="" width="200" height="80" />
        <h1 className="h3 mb-3 fw-normal">Please login</h1>
        <ValidationError />
        <Input label={"Email"} type={"email"} state={email} setState={setEmail} />
        <Input label={"Password"} type={"password"} state={password} setState={setPassword} />


        <button className="btn btn-primary w-100 py-2 mt-3" disabled={isLoading} onClick={loginHandler} type="submit">{isLoading ? "Loading..." : 'Login'}</button>
      </form>
    </main>
  </div>
  )
}

export default Login