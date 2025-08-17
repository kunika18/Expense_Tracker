import React,{useState, useEffect} from 'react'
import {Form, Input, message} from 'antd'
import {Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import Spinner from '../components/Spinner'
const Register = () => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  // from submit
  const submitHandler = async(values) => {
            try {
              setLoading(true)
              await axios.post('api/v1/users/register', values)
              message.success('Registered Successfully')
              setLoading(false)
              navigate('/login')
            } catch (error) {
              setLoading(false)
               message.error('invalid username or password')
            }
  };
  // prevent for login user
  useEffect( () => {
     if(localStorage.getItem("user")){
        navigate("/");
     }
  },  [navigate]);

  return (
    <>
     <div className='register-page'>
        {loading && <Spinner/>}
       <Form layout ="vertical" onFinish ={submitHandler}>
            <h3> Register Form</h3>
           <Form.Item label = "Name" name= "name">
                 <Input/>
           </Form.Item>
           <Form.Item label = "Email" name= "email">
                 <Input type = "email"/>
           </Form.Item>
           <Form.Item label = "Password" name= "password">
                 <Input type= "password"/>
           </Form.Item>
           <div className=' d-flex justify-content-between'>
                <Link to="/login"> Already Registerd?  Login</Link>
                <button className='btn btn-primary' type="submit">Register</button>

           </div>
       </Form>
       

     </div>
    </>
  )
}

export default Register
