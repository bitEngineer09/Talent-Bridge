import { useContext } from "react";
import { ReportContext } from "../context/ReportContext";

const HelpSupport = () => {
  const { reportFile } = useContext(ReportContext);

  if (reportFile.length === 0) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center p-6">
        <div className="text-center">
          <div className="text-6xl mb-4">📝</div>
          <p className="text-lg sm:text-xl font-semibold text-gray-400">No reports yet!</p>
          <p className="text-sm text-gray-500 mt-2">Reported issues will appear here</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 p-4 sm:p-6">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="bg-gray-800/90 backdrop-blur-sm border border-gray-700/50 rounded-xl p-4 sm:p-6 mb-4 sm:mb-6 
        shadow-lg">
          <h2 className="text-xl sm:text-2xl font-semibold text-white">Reported Issues</h2>
          <p className="text-sm text-gray-400 mt-1">{reportFile.length} report(s) submitted</p>
        </div>

        {/* Reports List */}
        <div className="space-y-4">
          {reportFile.map((report) => (
            <div
              key={report.id}
              className="bg-gray-800/90 backdrop-blur-sm border border-gray-700/50 rounded-xl p-4 sm:p-5 
              shadow-md hover:shadow-xl hover:shadow-gray-900/50 transition-all duration-300 
              hover:border-gray-600 group"
            >
              {/* Date & Address */}
              <div className="mb-4">
                <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-400 mb-2">
                  <span>📅</span>
                  <span>{report.date}</span>
                </div>
                <div className="flex items-start gap-2 text-sm sm:text-base">
                  <span className="text-gray-400 mt-0.5">📍</span>
                  <div>
                    <span className="text-gray-400">Address:</span>
                    <p className="text-gray-300 break-words mt-0.5">{report.address}</p>
                  </div>
                </div>
              </div>

              {/* Images Grid */}
              {report.images && report.images.length > 0 ? (
                <div className={`grid gap-3 ${
                  report.images.length === 1 ? 'grid-cols-1' : 
                  report.images.length === 2 ? 'grid-cols-2' : 
                  'grid-cols-2 sm:grid-cols-3'
                }`}>
                  {report.images.map((img, index) => (
                    <div key={index} className="overflow-hidden rounded-lg relative group/img">
                      <img
                        src={img}
                        alt={`report ${index + 1}`}
                        className="w-full h-48 object-cover rounded-lg 
                        group-hover/img:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover/img:bg-black/20 
                      transition-colors duration-300 rounded-lg"></div>
                      <div className="absolute top-2 right-2 bg-gray-900/80 text-white text-xs 
                      px-2 py-1 rounded-full">
                        {index + 1}/{report.images.length}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                // Fallback for single image (if old data exists)
                report.image && (
                  <div className="overflow-hidden rounded-lg relative group/img">
                    <img
                      src={report.image}
                      alt="report"
                      className="w-full max-h-64 object-cover rounded-lg 
                      group-hover/img:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover/img:bg-black/20 
                    transition-colors duration-300 rounded-lg"></div>
                  </div>
                )
              )}

              {/* Status Badge (optional) */}
              <div className="mt-4 pt-3 border-t border-gray-700/50">
                <span className="inline-block bg-yellow-900/30 border border-yellow-700/50 
                text-yellow-400 text-xs px-3 py-1 rounded-full font-medium">
                  ⏳ Under Review
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HelpSupport;