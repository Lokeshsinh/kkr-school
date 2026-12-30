import React from "react";
import { menu, slug } from "./data";
import { Btn, Icon } from "./ui";
import { Home } from "./pages/Home";
import { Login } from "./pages/Login";
import { Inner } from "./pages/Inner";
import { LOGO } from "./logo";
export default function App() {
  const read=()=>location.hash.slice(1)||"home";
  const [page,setPage]=React.useState(read);
  const [open,setOpen]=React.useState(false);
  const [sub,setSub]=React.useState("");
  React.useEffect(()=>{const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("seen");o.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll("main section:not(.hero)").forEach(el=>{el.classList.add("reveal");o.observe(el)});return()=>o.disconnect()},[page]);
  React.useEffect(()=>{const f=()=>{setPage(read());setOpen(false);window.scrollTo(0,0)};window.addEventListener("hashchange",f);return()=>window.removeEventListener("hashchange",f)},[]);
  let view=<Home/>;
  if(page==="login") view=<Login/>;
  menu.forEach(([,g])=>g.forEach(t=>{if(slug(t)===page) view=<Inner key={t} title={t} group={g}/>}));
  const brand=<a className="brand" href="#home"><img src={LOGO} alt=""/><span><b>Dr. KKR’s Gowtham</b>Educational Institutions</span></a>;
  return <>
    <header>{brand}
      <button className="burger" aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(!open)}><i/><i/><i/></button>
      <nav className={open?"show":""}><a className="home" href="#home"><Icon n="Home"/>Home</a>
        {menu.map(([n,g])=><div className={sub===n?"drop ex":"drop"} key={n}><a href={"#"+slug(g[0])} onClick={(e:any)=>{if(window.innerWidth<=900&&g.length>1){e.preventDefault();setSub(sub===n?"":n)}}}><Icon n={n}/>{n}</a><ul>{g.map(t=><li key={t}><a href={"#"+slug(t)}>{t}</a></li>)}</ul></div>)}
        <Btn to="Login">Login</Btn></nav>
    </header>
    <main key={page}>{view}</main>
    <footer>{brand}<div className="cols">{menu.map(([n,g])=><div key={n}><h4>{n}</h4>{g.map(t=><a key={t} href={"#"+slug(t)}>{t}</a>)}</div>)}</div>
      <p>© 2014 KKR’s Gowtham Educational Institutions</p></footer>
  </>;
}
