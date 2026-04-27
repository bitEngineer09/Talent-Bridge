import { createContext, useState } from "react";

export const ReportContext = createContext();

export const ReportProvider = ({ children }) => {
  const [reportFile, setReportFile] = useState([]);

  const reportAdd = (report) => {
    setReportFile((prev) => [...prev, report]);
  };

  return (
    <ReportContext.Provider value={{ reportFile, reportAdd }}>
      {children}
    </ReportContext.Provider>
  );
};
