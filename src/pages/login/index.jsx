import UserLayout from '@/layout/UserLayout/layout'
import { useRouter } from 'next/router'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import styles from './style.module.css'
import { loginUser, registerUser } from '@/config/redux/action/authAction'

function LoginComponent() {

  const authState = useSelector((state) => state.auth)
  const router = useRouter();
  const dispatch = useDispatch();

  const [isLoginMethod, setIsLoginMethod] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [name, setName] = useState("");

  useEffect (()=> {
    if(authState.loggedIn) {
      router.push("/dashboard")
    }
  }, [authState.loggedIn, router])

  const handleRegister = () => {
    console.log("Register");
    console.log("Dispatching", {username, name, email, password})
    dispatch(registerUser({username, name, email, password}))
  }

  return (
    
    <div>
      <UserLayout>

        <div className={styles.container}>
        <div className={styles.cardContainer}>

          <div className={styles.cardContainer_left}>
            <p className={styles.cardLeft_heading}>{isLoginMethod ? "Sign In" : "Sign Up"}</p>

            <div className={styles.inputContainers}>
              <div className={styles.inputRow}>
            <input onChange={(e) => setUsername(e.target.value)} className={styles.inputField} type="text" placeholder='Username' />
            <input onChange={(e) => setName(e.target.value)} className={styles.inputField} type="text" placeholder='Name' />
            </div>
            <input onChange={(e) => setEmail(e.target.value)} className={styles.inputField} type="text" placeholder='Email' />
            <input onChange={(e) => setPassword(e.target.value)} className={styles.inputField} type="password" placeholder='Password' />

            <div onClick={() => {
                handleRegister()
            }} className={styles.buttonWithOutline}>
            <p>{isLoginMethod ? "Sign In" : "Sign Up"}</p>
            </div>

            </div>
          </div>
          <div className={styles.cardContainer_right}>

          </div>

        </div>
        </div>

      </UserLayout>
    </div>
  )
}

export default LoginComponent