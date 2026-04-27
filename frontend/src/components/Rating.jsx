
import React from 'react'
import { CiStar } from "react-icons/ci";
import { PiUsersThree } from "react-icons/pi";

const Rating = () => {
  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6">
      <div className="max-w-lg mx-auto">
        <div className="flex items-center justify-center bg-white border border-rose-100 rounded-2xl overflow-hidden shadow-sm shadow-rose-100/50">
          <div className="flex-1 flex flex-col items-center py-5 px-6">
            <div className="flex items-center gap-2 mb-1">
              <CiStar className="text-amber-400 text-2xl" />
              <span className="text-2xl font-bold text-slate-800 tabular-nums">4.7</span>
            </div>
            <p className="text-xs text-slate-400 uppercase tracking-widest font-medium">Service Rating</p>
          </div>
          <div className="w-px self-stretch bg-rose-100" />
          <div className="flex-1 flex flex-col items-center py-5 px-6">
            <div className="flex items-center gap-2 mb-1">
              <PiUsersThree className="text-rose-400 text-2xl" />
              <span className="text-2xl font-bold text-slate-800 tabular-nums">12M+</span>
            </div>
            <p className="text-xs text-slate-400 uppercase tracking-widest font-medium">Global Customers</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Rating;