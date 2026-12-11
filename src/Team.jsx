import React from "react";
import "./team.css";

const people = [
  {
    "name": "Doina Rădescu",
    "role": "Quality Operations Lead",
    "bio": "Maps the decisions a quality team makes after a suspect lot is identified, from the first hold through documented review.",
    "image": "/team-portraits/doina-radescu.jpg"
  },
  {
    "name": "Călin Poenaru",
    "role": "Evidence Systems Lead",
    "bio": "Connects lot, inspection, and supplier records so the reviewer can see which observations support a finding.",
    "image": "/team-portraits/calin-poenaru.jpg"
  },
  {
    "name": "Nehir Oprea",
    "role": "Product Designer",
    "bio": "Designs case views that keep unresolved questions and the reviewer’s next step visible.",
    "image": "/team-portraits/nehir-oprea.jpg"
  }
];

export function Team({ standalone = false }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section className="portfolio-team team-defecttrail" id="team" aria-labelledby="team-heading">
      <div className="portfolio-team-inner">
        <header className="portfolio-team-intro">
          <p className="portfolio-team-location">Bucharest, Romania</p>
          <Heading className="portfolio-team-heading" id="team-heading">Meet the DefectTrail team</Heading>
          <p>The perspectives behind DefectTrail’s work on source-linked quality investigations.</p>
        </header>
        <ul className="portfolio-team-profiles" role="list">
          {people.map(({ name, role, bio, image }) => (
            <li key={name}>
              <article className="portfolio-team-profile">
                <div className="portfolio-team-photo">
                  <img src={image} alt="" width="508" height="824" loading="lazy" decoding="async" />
                </div>
                <div className="portfolio-team-copy">
                  <h3>{name}</h3>
                  <p className="portfolio-team-role">{role}</p>
                  <p>{bio}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
        {!standalone && (
          <p className="portfolio-team-page-link">
            <a href="/team/">View the Team page <span aria-hidden="true">↗</span></a>
          </p>
        )}
        <p className="portfolio-team-note">Fictional team profiles with generated portraits.</p>
      </div>
    </section>
  );
}
