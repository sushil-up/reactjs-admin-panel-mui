import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
	Button,
  Grid,
  Link,
  TextField,
	Typography,
  FormGroup,
  FormControlLabel,
  Checkbox,
} from '@mui/material';

import classes from "../assets/css/custom.module.css";
import LoginImage from "../assets/images/signin.png";
import Authsrevices from "../services/Auth";
import RouteConstant from "../constants/RouteConstants";
import { saveToken } from "../redux/reduces/AuthReducer";
import { useDispatch } from "react-redux";
import { saveUserData } from "../redux/reduces/UserReducer";
import { toast } from "react-toastify";

const Login = () => {
  const [loginDeatils, setLoginDetails] = useState({ email: "", password: "" });
  const [error, setError] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handelChange = (event) => {
    setLoginDetails({
      ...loginDeatils,
      [event.target.name]: event.target.value,
    });
  };

  const handleCheckBoxChange = (event) => {
    console.log(' checkbox - ', event.target.value)
  }

  const handelLogin = (event) => {
    event.preventDefault();
    if (loginDeatils.email.trim() && loginDeatils.password.trim()) {
      Authsrevices.userLogin(loginDeatils)
        .then((res) => {
          if (res.status === 200) {
            localStorage.setItem("refreshToken", res.data.data.token);
            dispatch(saveToken(res.data.data.token));
            dispatch(saveUserData(res.data.data.userDetails));
            navigate(RouteConstant.ROUTE_DASHBOARD);
          }
        })
        .catch((err) => {
          debugger;
          toast.error(err.response.data.message);
        });
    } else {
      setError(true);
    }
  };

  return (
      <Grid 
        container 
        spacing={2}
        mt={0}
        alignItems="center"
      >

        <Grid 
          xs={6}
          p={12}
          className={classes.greyBack}
        >
          <Typography
            variant="h4"
            style={{color:"#ffffff", fontWeight: 'bold'}}
          >
            Institution Portal
          </Typography>
          <Typography
            style={{color:"#ffffff"}}
            mt={1}
            mb={6}
          >
            Welcome back to your Institution/Care team’s Curetrax Portal
          </Typography>
          <img src={LoginImage} className={classes.loginImg} alt="Login" />

        </Grid>

        <Grid  
          xs={6}
          p={12}
          >
          <TextField
            name="email"
            type="email"
            label="Email address" 
            variant="outlined"
            fullWidth
            sx={{ mb: 2 }}
            onChange={handelChange}
            value={loginDeatils.email}
            error={error && !loginDeatils.email.trim()}
            helperText={
              error && !loginDeatils.email.trim() && "Email is Required"
            }
          />
          <TextField
            name="password"
            type="password"
            variant="outlined"
            label="Password"
            fullWidth
            sx={{ mb: 2 }}
            onChange={handelChange}
            value={loginDeatils.password}
            error={error && !loginDeatils.password.trim()}
            helperText={
              error && !loginDeatils.password.trim() && "Password is Required"
            }
          />

          <FormGroup>
            <FormControlLabel control={<Checkbox onChange={handleCheckBoxChange}/>} label="Remeber me" />
          </FormGroup>

          <Button variant="contained" fullWidth sx={{ my: 2 }} onClick={handelLogin}>Login</Button>
          
          <Link href="#" underline="none"> Forgot Password?</Link>
        </Grid>
    </Grid>
  );
};

export default Login;
