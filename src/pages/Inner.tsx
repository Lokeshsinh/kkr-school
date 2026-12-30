import React from "react";
import { towns, pay, slug } from "../data";
import { content, story, fill } from "../Content";
import { extra } from "../Extra";
import { pic, school, robots, places } from "../images";
import { Btn } from "../ui";

function Place({ town }: { town: string }) {
  const [src, setSrc] = React.useState("");
  const name = places[town];
  React.useEffect(() => {
    fetch("https://en.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(name))
      .then(r => r.json()).then(d => setSrc(d.thumbnail?.source || "")).catch(() => {});
  }, [name]);
  return <div className="card">
    <div className="shot">{src ? <img src={src} alt={name} /> : <span>{name}</span>}</div>
    <h3>{town}</h3>
    <p><a href={"https://en.wikipedia.org/wiki/" + encodeURIComponent(name)}>{name} (photo: Wikipedia)</a></p>
  </div>;
}

export function Inner({ title, group }: { title: string; group: string[] }) {
  const [sent, setSent] = React.useState("");
  const page = content[title];
  const form = ["Enquiry", "Contact Us", "Query / Suggestions", "Interaction with Dr. KKR"].includes(title);
  const list = title === "Robotics" ? robots : school;
  const start = Object.keys(content).indexOf(title);
  const photo = (i: number) => pic(list[(start + i) % list.length]);

  return <>
    <section className="banner" style={{ backgroundImage: `linear-gradient(#0f0e2499,#0f0e24b3),url(${photo(0)})` }}>
      <h1>{title}</h1><p>{page.intro}</p>
    </section>
    <section>
      <nav className="tabs">{group.map(g => <a key={g} className={g === title ? "on" : ""} href={"#" + slug(g)}>{g}</a>)}</nav>
      <div className="intro">
        <div className="shot"><img src={photo(1)} alt={title} /></div>
        <div>{page.points.map(t => <div className="point" key={t}>{t}</div>)}<Btn to="Enquiry">Enquire now</Btn></div>
      </div>
      <p className="lead more">{page.more}</p>

      <div className="reads">{extra[title].map(([h, t]) => <article key={h}><h3>{h}</h3><p>{t}</p></article>)}</div>

      {title === "About" && story.map(([h, t]) => <div key={h}><h2>{h}</h2><p className="lead">{t}</p></div>)}

      {title === "Branches" && <><h2>Our branches</h2><div className="grid">{towns.map(t => <Place key={t} town={t} />)}</div></>}

      {form && <><h2>Write to us</h2>
        <form onSubmit={e => { e.preventDefault(); setSent("Design preview only. Nothing was sent."); }}>
          <label>Name<input required /></label><label>Phone<input type="tel" required /></label><label>Message<textarea rows={4} /></label>
          <button className="btn">Send message</button><p role="status">{sent}</p>
        </form></>}

      <h2>Common questions</h2>
      <div className="faq">{page.faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>

      {fill[title] && <><h2>School details</h2><div className="grid">{fill[title].map(f => <div className="todo" key={f}>To be added: {f}</div>)}</div></>}

      {!form && title !== "Branches" && <><h2>Gallery</h2><div className="grid">{[2, 3, 4].map(i => <div className="shot" key={i}><img src={photo(i)} alt={`${title} ${i - 1}`} /></div>)}</div></>}

   
    </section>
  </>;
}