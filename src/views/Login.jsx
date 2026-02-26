import axios from "axios";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";

const API_BASE = import.meta.env.VITE_API_BASE
const API_PATH = import.meta.env.VITE_API_PATH


function Login() {
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    formState: { errors, isValid }
  } = useForm({
    mode: "onChange",
    defaultValues: {
      username: "yian33514@gmail.com",
      password: ""
    }
  })
  // const [formData, setFormData] = useState({
  //   username: '',
  //   password: ''
  // })
  // const handleInputChange = (e) => {
  //   const { name, value } = e.target;
  //   setFormData(prev => ({
  //     ...prev,
  //     [name]: value
  //   }))
  // }
  useEffect(() => {
    const token = document.cookie
      .split("; ")
      .find((row) => row.startsWith("hexToken="))
      ?.split("=")[1];
    if (token) {
      axios.defaults.headers.common['Authorization'] = token;
    }

    const checkLogin = async () => {
      try {
        const res = await axios.post(`${API_BASE}/api/user/check`,);
        console.log(res);
      } catch (error) {
        console.log(error.response);
      }
    }
    checkLogin();
  }, []);

  const onSubmit = async (formData) => {
    try {
      const res = await axios.post(`${API_BASE}/admin/signin`, formData);
      console.log(res);
      navigate('/checkout')
    } catch (error) {
      console.log(error.response);
    }
  }
  return (
    <>
      <div className="container login">
        <div className="row justify-content-center">
          <h1 className='h3 fw-bold'>請先登入</h1>
          <div className="col-8">
            <form id='form' className='form-signin' onSubmit={handleSubmit(onSubmit)}>
              <div className="form-floating mb-3">
                <input type="email" className="form-control" name='username' id='username' placeholder="name@example.com"
                  // value={formData.username}
                  // onChange={(e) => handleInputChange(e)} 
                  {...register("username", {
                    required: "請輸入 Email",
                    pattern: {
                      value: /^\S+@\S+$/i,
                      message: "Email 格式不正確",
                    },
                  })
                  }
                />
                <label htmlFor="username">Email address</label>
                {
                  errors.username && (
                    <p className="text-danger">{errors.username.message}</p>
                  )
                }
              </div>
              <div className="form-floating">
                <input type="password" className="form-control" name='password' id='password' placeholder="Password"
                  // value={formData.password}
                  // onChange={(e) => handleInputChange(e)}
                  {...register("password", {
                    required: "請輸入密碼",
                    minLength: {
                      value: 6,
                      message: "密碼長度至少需 6 碼",
                    },
                  })}
                />
                <label htmlFor="password">Password</label>
                {
                  errors.password && (
                    <p className="text-danger">{errors.password.message}</p>
                  )
                }
              </div>
              <button type="submit" className="btn btn-primary mt-3 w-100" disabled={!isValid}>登入</button>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}

export default Login;