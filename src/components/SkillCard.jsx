export default function SkillCard({ skill }) {
  return (
    <article className="skill-card">
      <span className="skill-icon">{skill.icon}</span>
      <h3>{skill.title}</h3>
      <p>{skill.description}</p>
    </article>
  );
}
