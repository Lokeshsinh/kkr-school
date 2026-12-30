import React from "react";
import { slug } from "./data";
const IDS=["1509062522246-3755977927d7","1577896851231-70ef18881754","1758270704763-22072a90d3b6","1758270704787-615782711641","1524178232363-1fb2b075b655","1580582932707-520aed937b7b","1758270704262-ecc82b23dc37"];
export const img=(i:number)=>"https://images.unsplash.com/photo-"+IDS[i%IDS.length]+"?fm=jpg&q=70&w=1200&auto=format&fit=crop";
export function Photo({name,label,cls=""}:{name:string;label:string;cls?:string}) {
  const [bad,setBad]=React.useState(false);
  const n=Array.from(name).reduce((a,c)=>a+c.charCodeAt(0),0);
  return <div className={"photo "+cls}>{bad?<span>{label}</span>:<img src={name==="robotics"?"https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=1200&q=70":img(n)} alt={label} loading="lazy" onError={()=>setBad(true)}/>}</div>;
}
const P:Record<string,string>={About:"M12 3a9 9 0 100 18 9 9 0 000-18zM12 11v6M12 7v.5",Admissions:"M5 3h14v18H5zM8 8h8M8 12h8M8 16h5",Achievements:"M8 4h8v6a4 4 0 01-8 0zM8 6H4c0 4 2 5 4 5M16 6h4c0 4-2 5-4 5M12 14v4M8 20h8","Campus life":"M3 21h18M5 21V9l7-5 7 5v12M10 21v-6h4v6",Branches:"M12 21s-7-6-7-12a7 7 0 0114 0c0 6-7 12-7 12zM12 7v4",Contact:"M3 6h18v12H3zM3 7l9 7 9-7",Home:"M3 11l9-8 9 8M6 10v10h12V10"};
export const Icon=({n}:{n:string})=><svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d={P[n]}/></svg>;
export const Btn=({to,children,alt}:{to:string;children:any;alt?:boolean})=><a className={alt?"btn alt":"btn"} href={"#"+slug(to)}>{children}</a>;