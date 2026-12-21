import "./ResultStrip.css";
import ResultMark from "../ResultMark/ResultMark";
import { fights, groupByYear } from "../../data/fights";

/** His whole career in one row, oldest bout first. */
const ResultStrip = () => (
  <div className="result-strip">
    <ol className="result-strip__years">
      {groupByYear([...fights].reverse()).map(([year, yearFights]) => (
        <li key={year} style={{ flexGrow: yearFights.length }}>
          <ol className="result-strip__bouts">
            {yearFights.map((fight) => (
              <li key={fight.id}>
                <ResultMark
                  result={fight.result}
                  isTitleFight={Boolean(fight.title)}
                />
                <span className="visually-hidden">
                  {` against ${fight.opponent}, ${fight.month} ${year}`}
                  {fight.title && `, ${fight.title}`}
                </span>
              </li>
            ))}
          </ol>
          <span className="result-strip__year" aria-hidden="true">
            {year}
          </span>
        </li>
      ))}
    </ol>
    <p className="result-strip__key">Gold edge: title fight</p>
  </div>
);

export default ResultStrip;
