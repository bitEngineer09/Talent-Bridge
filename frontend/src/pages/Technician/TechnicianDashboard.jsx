import { useState } from "react";
import useMyAssignments from "../../hooks/Assignments/useMyAssignments";
import useUpdateAssignment from "../../hooks/Assignments/useUpdateAssignment";
import {
  CheckCircle2,
  MapPin,
  Phone,
  User,
  Wrench,
  ChevronRight,
  Zap,
  Star,
  AlertCircle,
  PlayCircle,
  ClipboardList,
  TrendingUp,
  Calendar,
  BadgeCheck,
} from "lucide-react";

const STATUS = {
  ASSIGNED: {
    label: "Assigned",
    color: "text-amber-400",
    bg: "bg-amber-400/10",
    border: "border-amber-400/20",
    dot: "bg-amber-400",
  },
  IN_PROGRESS: {
    label: "In Progress",
    color: "text-blue-400",
    bg: "bg-blue-400/10",
    border: "border-blue-400/20",
    dot: "bg-blue-400",
  },
  COMPLETED: {
    label: "Completed",
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
    border: "border-emerald-400/20",
    dot: "bg-emerald-400",
  },
};

// null = show all
const FILTER_MAP = {
  ALL: null,
  ASSIGNED: "ASSIGNED",
  IN_PROGRESS: "IN_PROGRESS",
  COMPLETED: "COMPLETED",
};

const StatCard = ({ icon: Icon, value, label, accent, filterKey, activeFilter, onClick }) => {
  const isActive = activeFilter === filterKey;
  return (
    <button
      onClick={() => onClick(filterKey)}
      className={`flex-1 min-w-30 bg-[#161B22] border rounded-2xl p-4 flex items-center gap-3
        transition-all duration-300 hover:-translate-y-0.5 text-left cursor-pointer
        ${isActive
          ? "border-[#FF6B00]/60 shadow-lg shadow-orange-900/20 ring-1 ring-[#FF6B00]/20"
          : "border-white/5 hover:border-[#FF6B00]/30"
        }`}
    >
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
        style={{ background: `${accent}18` }}
      >
        <Icon size={18} style={{ color: accent }} />
      </div>
      <div className="flex-1">
        <p className="text-xl font-bold text-white leading-none">{value}</p>
        <p className="text-[11px] text-white/40 mt-0.5">{label}</p>
      </div>
      {isActive && (
        <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: accent }} />
      )}
    </button>
  );
};

const TaskCard = ({ task, acceptAssignment, completeAssignment }) => {
  const cfg = STATUS[task.assignmentStatus] || STATUS.ASSIGNED;
  const isCompleted = task.assignmentStatus === "COMPLETED";

  return (
    <div
      className={`relative bg-[#161B22] border rounded-2xl overflow-hidden transition-all duration-300 group
        ${isCompleted
          ? "border-white/5 opacity-70"
          : "border-white/5 hover:border-[#FF6B00]/30 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/50"
        }`}
    >
      {!isCompleted && (
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-linear-to-r from-[#FF6B00] via-[#FF6B00]/60 to-transparent" />
      )}

      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#FF6B00]/10 flex items-center justify-center">
              <Wrench size={14} className="text-[#FF6B00]" />
            </div>
            <div>
              <p className="text-xs text-white/35 leading-none mb-0.5">Booking ID</p>
              <p className="text-sm font-bold text-white">{task.bookingId}</p>
            </div>
          </div>

          <span
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold border ${cfg.bg} ${cfg.color} ${cfg.border}`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot} animate-pulse`} />
            {cfg.label}
          </span>
        </div>

        {/* Service */}
        <div className="mb-4 pb-4 border-b border-white/5">
          <p className="text-[10px] text-white/30 uppercase tracking-widest font-semibold mb-1">
            Service
          </p>
          <p className="text-base font-semibold text-white group-hover:text-[#FF6B00] transition-colors duration-200">
            {task.serviceName}
          </p>
        </div>

        {/* Customer details */}
        <div className="space-y-2.5">
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-6 rounded-md bg-white/5 flex items-center justify-center shrink-0">
              <User size={11} className="text-white/50" />
            </div>
            <span className="text-sm text-white/70">{task.customerName}</span>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-6 rounded-md bg-white/5 flex items-center justify-center shrink-0">
              <Phone size={11} className="text-white/50" />
            </div>
            <span className="text-sm text-white/70">{task.customerPhone}</span>
          </div>
          <div className="flex items-start gap-2.5">
            <div className="w-6 h-6 rounded-md bg-white/5 flex items-center justify-center shrink-0 mt-0.5">
              <MapPin size={11} className="text-white/50" />
            </div>
            <span className="text-sm text-white/70 leading-snug">{task.customerAddress}</span>
          </div>
        </div>

        {/* Action buttons */}
        {task.assignmentStatus === "ASSIGNED" && (
          <button
            onClick={() => acceptAssignment(task.id)}
            className="mt-5 w-full flex items-center justify-center gap-2 bg-[#FF6B00] hover:bg-[#e85f00] text-white font-semibold text-sm py-2.5 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-orange-900/40 active:scale-95"
          >
            <PlayCircle size={15} />
            Accept Task
            <ChevronRight size={14} />
          </button>
        )}

        {task.assignmentStatus === "IN_PROGRESS" && (
          <button
            onClick={() => completeAssignment(task.id)}
            className="mt-5 w-full flex items-center justify-center gap-2 bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/30 text-emerald-400 font-semibold text-sm py-2.5 rounded-xl transition-all duration-200 active:scale-95"
          >
            <CheckCircle2 size={15} />
            Mark Complete
          </button>
        )}

        {task.assignmentStatus === "COMPLETED" && (
          <div className="mt-5 w-full flex items-center justify-center gap-2 bg-white-3 border border-white/5 text-white/30 text-sm py-2.5 rounded-xl">
            <BadgeCheck size={15} />
            Completed
          </div>
        )}
      </div>
    </div>
  );
};

const TechnicianDashboard = () => {
  const { assignments, isLoading } = useMyAssignments();
  const { acceptAssignment, completeAssignment } = useUpdateAssignment();

  const [activeFilter, setActiveFilter] = useState("ALL");

  console.log(assignments);

  const total = assignments?.length ?? 0;
  const assigned = assignments?.filter((a) => a.assignmentStatus === "ASSIGNED").length ?? 0;
  const inProgress = assignments?.filter((a) => a.assignmentStatus === "IN_PROGRESS").length ?? 0;
  const completed = assignments?.filter((a) => a.assignmentStatus === "COMPLETED").length ?? 0;

  const filterValue = FILTER_MAP[activeFilter];
  const filteredAssignments = filterValue
    ? assignments?.filter((a) => a.assignmentStatus === filterValue)
    : assignments;

  // clicking the active filter again resets to ALL
  const handleFilter = (key) => {
    setActiveFilter((prev) => (prev === key && key !== "ALL" ? "ALL" : key));
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0D1117] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-2 border-[#FF6B00]/30 border-t-[#FF6B00] rounded-full animate-spin" />
          <p className="text-white/40 text-sm">Loading tasks…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0D1117] text-white px-4 sm:px-6 lg:px-10 py-8">

      {/* Page Header */}
      <div className="mb-8">
        <p className="text-[10px] text-[#FF6B00] uppercase tracking-widest font-bold mb-1.5 flex items-center gap-1.5">
          <Zap size={10} />
          Technician Portal
        </p>
        <div className="flex items-end justify-between">
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            My Tasks
          </h1>
          <div className="flex items-center gap-1.5 text-xs text-white/40 bg-white/5 border border-white/5 rounded-full px-3 py-1.5">
            <Calendar size={11} />
            Today
          </div>
        </div>
      </div>

      {/* Stats Row — clickable filters */}
      <div className="flex gap-3 mb-6 overflow-x-auto py-1">
        <StatCard
          icon={ClipboardList} value={total} label="Total Tasks" accent="#FF6B00"
          filterKey="ALL" activeFilter={activeFilter} onClick={handleFilter}
        />
        <StatCard
          icon={AlertCircle} value={assigned} label="Assigned" accent="#FBBF24"
          filterKey="ASSIGNED" activeFilter={activeFilter} onClick={handleFilter}
        />
        <StatCard
          icon={TrendingUp} value={inProgress} label="In Progress" accent="#60A5FA"
          filterKey="IN_PROGRESS" activeFilter={activeFilter} onClick={handleFilter}
        />
        <StatCard
          icon={Star} value={completed} label="Completed" accent="#34D399"
          filterKey="COMPLETED" activeFilter={activeFilter} onClick={handleFilter}
        />
      </div>

      {/* Active filter pill */}
      {activeFilter !== "ALL" && (
        <div className="mb-5 flex items-center gap-2">
          <span className="text-xs text-white/40">Showing:</span>
          <span className="text-xs font-semibold text-[#FF6B00] bg-[#FF6B00]/10 border border-[#FF6B00]/20 px-3 py-1 rounded-full">
            {activeFilter === "IN_PROGRESS" ? "In Progress" : activeFilter.charAt(0) + activeFilter.slice(1).toLowerCase()}
          </span>
          <span className="text-xs text-white/25">· {filteredAssignments?.length ?? 0} tasks</span>
        </div>
      )}

      {/* Task Grid / Empty state */}
      {filteredAssignments?.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 gap-4">
          <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center">
            <ClipboardList size={28} className="text-white/20" />
          </div>
          <p className="text-white/30 text-sm">
            {activeFilter === "ALL"
              ? "No tasks assigned yet"
              : `No ${activeFilter.toLowerCase().replace("_", " ")} tasks`}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredAssignments?.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              acceptAssignment={acceptAssignment}
              completeAssignment={completeAssignment}
            />
          ))}
        </div>
      )}

      <p className="mt-10 text-center text-[11px] text-white/20">
        TalentBridge · Technician Dashboard
      </p>
    </div>
  );
};

export default TechnicianDashboard;