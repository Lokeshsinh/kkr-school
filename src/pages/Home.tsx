import React from "react";
import { U } from "../data";
import { Slider } from "./Slider";
import { Photo, Btn, Icon, img } from "../ui";
export function Home() {
  return <>
    <Slider/>
    <div className="ticker"><div>PASALA MOHITH 260310432915. JEE Main 2026 results and IIT 2026 results are out.</div></div>
    <section className="quick">{["Admissions","Achievements","Campus life","Branches","Contact"].map((n,i)=><a key={n} style={{animationDelay:i*.12+"s"}} href={"#"+(n==="Campus life"?"campus":n==="Contact"?"contact-us":n.toLowerCase())}><Icon n={n}/>{n}</a>)}</section>
    <section><h2>Where every child finds a way to learn</h2><p className="lead">From play-way lessons in primary classes to robotics and digital learning.</p><div className="grid">
      {["Primary","E Learning","Transportation","Robotics"].map(n=><div className="card" key={n}><Photo name={n.toLowerCase().replace(" ","-")} label={n}/><h3><a href={"#"+n.toLowerCase().replace(" ","-")}>{n}. Read more</a></h3></div>)}
    </div></section>
    <section><h2>One target: a strong foundation</h2>
      <p className="lead">An outgoing student of Gowtham should carry with him the profound knowledge of the fundamentals of the subject that will enable him to get a brilliant rank in competitive exams like IIT, AIEEE, BITSAT, EAMCET and JIPMER.</p>
      <div className="stats">
        <a href={U+"2295"} className="c1"><b>JEE Main</b>View 2026 results</a>
        <a href={U+"2294"} className="c2"><b>IIT</b>View 2026 results</a>
        <a href="https://www.practically.com/" className="c3"><b>3000+</b>Videos with Practically</a>
        <a href="https://www.practically.com/" className="c4"><b>1000+</b>Simulations with Practically</a>
      </div></section>
    <div className="strip"><div>{[0,1,2,3,4,5,6,0,1,2,3,4,5,6].map((n,i)=><img key={i} src={img(n)} alt="" onError={(e:any)=>e.target.style.display="none"}/>)}</div></div>
    <section><h2>Know a school by its results</h2><p className="lead">Before choosing a school, ask how many of its old students secured ranks in competitive examinations. A school should keep track of what its alumni have become.</p></section>
    <section className="cta"><h2>Your child’s next chapter starts here</h2><p className="lead">Talk to us about admissions at your nearest branch.</p><Btn to="Enquiry" alt>Make an enquiry</Btn></section>
  </>;
}
