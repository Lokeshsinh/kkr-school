import React from "react";
export function Login() {
  const [msg,setMsg]=React.useState("");
  return <section className="split"><form onSubmit={(e:any)=>{e.preventDefault();setMsg("Design preview only. Sign-in is not connected yet.")}}>
    <h1>Login</h1>
    <label>User ID<input required/></label>
    <label>Password<input type="password" required/></label>
    <button className="btn">Log in</button><p role="status">{msg}</p>
  </form></section>;
}
