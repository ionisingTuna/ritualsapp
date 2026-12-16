import { Link } from 'react-router-dom';
import { version } from '../../package.json';
import './landing.css';

const habits = [['Read', [1, 1, 1, 0, 1, 0, 0]], ['Walk', [1, 0, 1, 1, 1, 0, 0]], ['Make time', [0, 1, 1, 0, 1, 0, 0]]] as const;
const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function Landing() {
  return (
    <div className="rit-landing">
      <header className="rit-bar"><b><span aria-hidden="true">▦</span> Ritual Grid</b><small>v{version}</small></header>
      <main className="rit-main">
        <section className="rit-hero" aria-labelledby="rit-title">
          <div>
            <p className="rit-label">A daily habit tracker</p>
            <h1 id="rit-title">Small things <em>add up.</em></h1>
            <p className="rit-lede">Give the habits you care about a place to land. Tick them off as you go, and see how the week is taking shape.</p>
            <div className="rit-actions"><Link to="/app">Open Ritual Grid <span aria-hidden="true">→</span></Link><Link to="/auth">Sign in</Link></div>
          </div>
          <figure className="rit-preview">
            <figcaption><b>Weekly habit grid</b><span>Example only</span></figcaption>
            <table><thead><tr><th scope="col">Habit</th>{days.map(day => <th key={day} scope="col"><abbr title={day} aria-label={day}>{day[0]}</abbr></th>)}</tr></thead>
              <tbody>{habits.map(([name, marks]) => <tr key={name}><th scope="row">{name}</th>{marks.map((done, i) => <td key={i}><span aria-label={done ? 'Done' : 'Not marked'} className={done ? 'rit-done' : undefined}>{done ? '✓' : '·'}</span></td>)}</tr>)}</tbody></table>
            <p><span /> A tick marks a completed habit</p>
          </figure>
        </section>
        <section className="rit-guide" aria-label="What you can do">
          <div><b>01 / Set up</b><p>Add a habit you want to return to.</p></div>
          <div><b>02 / Check in</b><p>Mark what you did in the daily grid.</p></div>
          <div><b>03 / Look back</b><p>Use history and stats to see your pattern.</p></div>
        </section>
      </main>
    </div>
  );
}
