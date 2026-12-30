import React from "react";
import { about, towns, pay, slug, U } from "../data";
import { Photo, Btn, img } from "../ui";
export function Inner({title,group}:{title:string;group:string[]}) {
  const id=slug(title);
  const [sent,setSent]=React.useState("");
  const form=["Enquiry","Contact Us","Query / Suggestions","Interaction with Dr. KKR"].includes(title);
  return <>
    <section className="banner" style={{backgroundImage:"linear-gradient(#2a2050aa,#3d0710cc),url("+img(title.length)+")"}}><h1>{title}</h1><p>{about[title]||"Your "+title+" text goes here."}</p></section>
    <section>
      <nav className="tabs">{group.map(g=><a key={g} className={g===title?"on":""} href={"#"+slug(g)}>{g}</a>)}</nav>
      {title==="Branches" ? <div className="grid">{towns.map(t=><div className="card" key={t}><Photo name={slug(t)} label={t}/><h3>{t}</h3></div>)}</div>
      : form ? <form onSubmit={(e:any)=>{e.preventDefault();setSent("Design preview only. Nothing was sent.")}}>
          <label>Name<input required/></label><label>Phone<input type="tel" required/></label><label>Message<textarea rows={4}/></label>
          <button className="btn">Send message</button><p role="status">{sent}</p></form>
      : <div className="grid">{[1,2,3].map(i=><Photo key={i} name={id+"-"+i} label={title+" photo "+i}/>)}</div>}
      {title.startsWith("Admission") && <><h2>Pay fees online</h2><p>{pay.map(([n,m])=><a className="btn alt" key={n} href={"https://easypay.axisbank.co.in/easyPay/makePayment?mid="+m+"%3D"}>{n}</a>)}</p><Btn to="Enquiry">Make an enquiry</Btn></>}
    </section>
  </>;
}
