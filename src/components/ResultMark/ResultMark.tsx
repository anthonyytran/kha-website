import "./ResultMark.css";
import { resultLabels, type Result } from "../../data/fights";

interface ResultMarkProps {
  result: Result;
  isTitleFight?: boolean;
}

/** Wins are solid, losses and draws are outlined, title fights carry a gold edge. */
const ResultMark = ({ result, isTitleFight = false }: ResultMarkProps) => (
  <span
    className={`result-mark${result === "W" ? " result-mark--win" : ""}${
      isTitleFight ? " result-mark--title" : ""
    }`}
  >
    <span aria-hidden="true">{result}</span>
    <span className="visually-hidden">{resultLabels[result]}</span>
  </span>
);

export default ResultMark;
