import React from "react";
import { Btn } from "../ui";
import { kids, gudivada, gudavalli } from "../photos";
const slides = [
  { src: kids, title: "Where every child smiles", to: "Admissions", btn: "Explore admissions" },
  { src: gudivada, title: "Our Gudivada campus", to: "Campus", btn: "See the campus" },
  { src: gudavalli, title: "Our Gudavalli campus", to: "Branches", btn: "View branches" }];
export function Slider() {
  const [s, setS] = React.useState(0);
  React.useEffect(() => { const t = setTimeout(() => setS((s + 1) % slides.length), 5000); return () => clearTimeout(t) }, [s]);
  return <div className="show3">
    <div className="frame">{slides.map((x, i) => <img key={x.title} src={x.src} alt={x.title} className={i === s ? "on" : ""} />)}</div>
    <div className="caption">
      <div className="flex justify-start items-start flex-col gap-10">
        <h1 key={s}>{slides[s].title}</h1>
        <div style={{marginTop:'10px'}}>
          <Btn to={slides[s].to}>{slides[s].btn}</Btn>
        </div>
      </div>
      <div>{slides.map((x, i) => <button key={x.title} aria-label={x.title} className={i === s ? "on" : ""} onClick={() => setS(i)} />)}</div>
    </div>
  </div>;
}
