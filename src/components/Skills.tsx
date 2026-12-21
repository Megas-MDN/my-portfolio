import "./Skills.css";
import { skills } from "../data/profile";
import { useI18n } from "../i18n/I18nContext";
import SectionHeader from "./SectionHeader";

const Skills = () => {
  const { t, l } = useI18n();
  return (
    <section id="skills" className="skills" aria-labelledby="skills-title" data-scene="skills">
      <div className="container">
        <SectionHeader id="skills" label={t.skills.label} title={t.skills.title} intro={t.skills.intro} />
        <div className="ledger" data-reveal>
          <table>
            <thead>
              <tr className="mono">
                <th scope="col">No</th>
                <th scope="col">{t.skills.category}</th>
                <th scope="col">{t.skills.tools}</th>
              </tr>
            </thead>
            <tbody>
              {skills.map((group, i) => (
                <tr key={group.name.en}>
                  <td className="ledger-num">{i + 1}</td>
                  <th scope="row" className="mono">
                    {l(group.name)}
                  </th>
                  <td>
                    <ul className="ledger-items">
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default Skills;
