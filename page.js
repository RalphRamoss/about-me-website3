import { profile, education, about, skills, contact } from "./data";

const nav = [
  ["home", "Home"], ["education", "Education"], ["about", "About me"],
  ["skills", "Skills"], ["contact", "Contact"],
];

export default function Page() {
  return (
    <div className="shell">
      <header className="side">
        <a className="brand" href="#home">{profile.name}</a>
        <nav aria-label="Main">
          {nav.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
      </header>

      <main>
        <section id="home" className="hero">
          <img className="photo" src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}${profile.photo}`} alt={`Portrait of ${profile.name}`} width="200" height="200" />
          <div>
            <p className="role">{profile.role} · {profile.location}</p>
            <h1>Hi, I'm {profile.name}.</h1>
            <p className="lead">{profile.intro}</p>
            <p>{profile.welcome}</p>
            <a className="btn" href="#contact">Get in touch</a>
          </div>
        </section>

        <section id="education">
          <h2>Education</h2>
          <ol className="timeline">
            {education.map((e) => (
              <li key={e.school}>
                <span className="years">{e.years}</span>
                <h3>{e.school}</h3>
                {e.program && <p className="program">{e.program}</p>}
                {e.note && <p>{e.note}</p>}
              </li>
            ))}
          </ol>
        </section>

        <section id="about">
          <h2>About me</h2>
          {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
          <ul className="chips" aria-label="Interests">
            {about.interests.map((i) => <li key={i}>{i}</li>)}
          </ul>
        </section>

        <section id="skills">
          <h2>Skills</h2>
          {skills.map((g) => (
            <div key={g.group} className="skillrow">
              <h3>{g.group}</h3>
              <ul className="chips">{g.items.map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
          ))}
        </section>

        <section id="contact">
          <h2>Contact</h2>
          <p>The fastest way to reach me is email.</p>
          <p><a className="big" href={`mailto:${contact.email}`}>{contact.email}</a></p>
          <p className="links">
            {contact.links.map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>
            ))}
          </p>
        </section>

        <footer>© {new Date().getFullYear()} {profile.name}</footer>
      </main>
    </div>
  );
}
