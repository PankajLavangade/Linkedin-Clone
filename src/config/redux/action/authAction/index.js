import { clientServer } from "@/config";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const loginUser = createAsyncThunk(
 "user/login",
 async(user, thunkApi) => {
  try{
    
    const response = await clientServer.post("/users/login", {
      email: user.email,
      password: user.password
    });

    if(response.data.token) {
      localStorage.setItem("token", response.data.token)
    }else {
      return thunkApi.rejectWithValue({
        message: "Token not provided"
      })
    }

    return thunkApi.fulfillWithValue(response.data.token)

  } catch(error) {
    return thunkApi.rejectWithValue(error.response?.data || error.message)
  }
 }
)

export const registerUser = createAsyncThunk(
  "user/register",
  async(user, thunkApi) => {
    try{

      const request = await clientServer.post("/users/register", {
        username: user.username,
        password: user.password,
        email: user.email,
        name: user.name
      })
      return thunkApi.fulfillWithValue(request.data);

    } catch(err) {
      return thunkApi.rejectWithValue(err.response?.data || err.message);
    }
  }
)
