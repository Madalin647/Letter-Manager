"use client"
import Main from "../../components/Main";
import { useEffect,useState } from "react";
import SignUp from "../../components/SignUp";
import Login from "../../components/Login";


export default function page() {

  const [type, setType] = useState(null);

  useEffect(() => {
    const authType = localStorage.getItem('auth') || null;
    setType(authType);
  }, [setTimeout(() => {}, 100)]);


console.log(type)
  return (
    <Main>
      {type === 'account' ? <h1 className="main-title">Create your Account</h1> : (type === 'login' ? <Login/> : <SignUp />)}
    </Main>
  )
}
