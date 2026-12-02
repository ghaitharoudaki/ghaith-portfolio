import { Download, FileText } from "lucide-react";
import { RESUME_URL } from "../data/resume";

/** Split control: open the résumé in a new tab, or download the PDF. */
export default function ResumeActions({ variant = "ghost", compact = false }) {
  return (
    <div className={`resume-split resume-split-${variant}${compact ? " resume-split-compact" : ""}`} role="group" aria-label="Résumé">
      <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="resume-view">
        {compact ? "Résumé" : "View résumé"} <FileText size={compact ? 13 : 15} />
      </a>
      <a href={RESUME_URL} download className="resume-download" aria-label="Download résumé PDF" title="Download PDF">
        <Download size={compact ? 13 : 15} />
      </a>
    </div>
  );
}
