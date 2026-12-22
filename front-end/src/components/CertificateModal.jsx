import React from "react";
import { Award, Download, Printer, X } from "lucide-react";

const CertificateModal = ({
  studentName,
  examTitle,
  examCode,
  percentage,
  obtainedMarks,
  totalMarks,
  date,
  onClose,
}) => {
  const displayName = studentName || "Learner";
  const issueDate = date || new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const certId = `DD-${examCode || "CERT"}-${new Date().getFullYear()}`;

  const handleDownloadPNG = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 1400;
    canvas.height = 990;
    const ctx = canvas.getContext("2d");

    // Background
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Outer navy border
    ctx.strokeStyle = "#1e3a8a";
    ctx.lineWidth = 22;
    ctx.strokeRect(32, 32, canvas.width - 64, canvas.height - 64);

    // Inner gold accent border
    ctx.strokeStyle = "#d97706";
    ctx.lineWidth = 4;
    ctx.strokeRect(58, 58, canvas.width - 116, canvas.height - 116);

    // Subtle top accent band
    ctx.fillStyle = "#eff6ff";
    ctx.fillRect(60, 60, canvas.width - 120, 140);

    // Brand title
    ctx.fillStyle = "#1e3a8a";
    ctx.font = "bold 40px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("DEVDOJO LMS", canvas.width / 2, 140);

    // Certificate heading
    ctx.fillStyle = "#d97706";
    ctx.font = "bold 24px sans-serif";
    ctx.fillText("CERTIFICATE OF ACHIEVEMENT", canvas.width / 2, 275);

    ctx.fillStyle = "#475569";
    ctx.font = "26px Georgia, serif";
    ctx.fillText("This is proudly presented to", canvas.width / 2, 350);

    // Student Name
    ctx.fillStyle = "#0f172a";
    ctx.font = "bold 62px Georgia, serif";
    ctx.fillText(displayName, canvas.width / 2, 440);

    // Underline below name
    ctx.strokeStyle = "#d97706";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2 - 260, 465);
    ctx.lineTo(canvas.width / 2 + 260, 465);
    ctx.stroke();

    // Completion text
    ctx.fillStyle = "#475569";
    ctx.font = "25px Georgia, serif";
    ctx.fillText("for successfully passing the certification exam", canvas.width / 2, 535);

    // Exam title
    ctx.fillStyle = "#1e3a8a";
    ctx.font = "bold 42px sans-serif";
    ctx.fillText(examTitle, canvas.width / 2, 605);

    // Score
    ctx.fillStyle = "#059669";
    ctx.font = "bold 28px sans-serif";
    ctx.fillText(
      `Score: ${percentage}% (${obtainedMarks} / ${totalMarks} marks)`,
      canvas.width / 2,
      675
    );

    // Footer metadata
    ctx.fillStyle = "#334155";
    ctx.font = "20px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(`Issued: ${issueDate}`, 120, 845);
    ctx.fillText(`Certificate ID: ${certId}`, 120, 880);

    ctx.textAlign = "right";
    ctx.font = "italic 24px Georgia, serif";
    ctx.fillStyle = "#1e3a8a";
    ctx.fillText("DevDojo LMS Academic Board", canvas.width - 120, 845);
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(canvas.width - 420, 860);
    ctx.lineTo(canvas.width - 120, 860);
    ctx.stroke();
    ctx.font = "18px sans-serif";
    ctx.fillStyle = "#64748b";
    ctx.fillText("Authorized Signature", canvas.width - 120, 885);

    const link = document.createElement("a");
    const safeTitle = (examTitle || "certificate").replace(/[^a-z0-9]+/gi, "-").toLowerCase();
    link.download = `devdojo-${safeTitle}-certificate.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="relative w-full max-w-3xl rounded-2xl bg-white p-5 shadow-2xl">
        {/* Close */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close certificate"
          className="absolute right-4 top-4 rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 hover:text-gray-800"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Certificate Preview */}
        <div className="border-8 border-blue-900 p-2 bg-white">
          <div className="border-2 border-amber-500 bg-gradient-to-b from-blue-50/60 via-white to-white px-6 py-8 text-center">
            <div className="flex items-center justify-center gap-2 text-blue-900 mb-2">
              <Award className="h-8 w-8 text-amber-500" />
              <span className="text-2xl font-serif font-bold tracking-wider">DEVDOJO LMS</span>
            </div>

            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-600 mt-3">
              Certificate of Achievement
            </p>

            <p className="text-sm text-gray-600 font-serif mt-4">
              This is proudly presented to
            </p>

            <h3 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900 mt-2 pb-2 border-b-2 border-amber-500 inline-block px-6">
              {displayName}
            </h3>

            <p className="text-sm text-gray-600 font-serif mt-4">
              for successfully passing the certification exam
            </p>

            <h4 className="text-xl sm:text-2xl font-bold text-blue-900 mt-2">
              {examTitle}
            </h4>

            <p className="mt-3 inline-block rounded-full bg-emerald-50 border border-emerald-200 px-4 py-1 text-sm font-semibold text-emerald-700">
              Score: {percentage}% ({obtainedMarks} / {totalMarks} marks)
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-gray-200 pt-4 text-xs text-gray-600">
              <div className="text-center sm:text-left">
                <p><span className="font-semibold">Issued:</span> {issueDate}</p>
                <p><span className="font-semibold">Certificate ID:</span> {certId}</p>
              </div>
              <div className="text-center sm:text-right">
                <p className="font-serif italic text-sm text-blue-900">DevDojo LMS Academic Board</p>
                <p className="border-t border-gray-400 mt-1 pt-0.5 text-[11px] text-gray-500">
                  Authorized Signature
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-4 flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition"
          >
            <Printer className="h-4 w-4" />
            Print / Save PDF
          </button>
          <button
            type="button"
            onClick={handleDownloadPNG}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition"
          >
            <Download className="h-4 w-4" />
            Download Certificate (PNG)
          </button>
        </div>
      </div>
    </div>
  );
};

export default CertificateModal;
