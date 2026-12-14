import { skillGroups } from '../data/portfolio'

const Skills = () => (
  <section className="section section-shell skills-section" id="skills">
    <div className="section-heading">
      <span className="section-index">02 / TOOLKIT</span>
      <h2>التقنيات التي <span className="gradient-text">أعمل بها</span></h2>
      <p>مجموعة الأدوات التي استخدمتها في بناء مشاريع الويب.</p>
    </div>
    <div className="skill-groups">
      {skillGroups.map((group, index) => (
        <article className="skill-group glass-card" key={group.title}>
          <div className="skill-group-top">
            <span className="skill-number">0{index + 1}</span>
            <span className="skill-symbol">{['⌘', '⌁', '◫', '⌬'][index]}</span>
          </div>
          <h3>{group.title}</h3>
          <p>{group.subtitle}</p>
          <div className="skill-tags">
            {group.skills.map(skill => <span key={skill}>{skill}</span>)}
          </div>
        </article>
      ))}
    </div>
  </section>
)

export default Skills
