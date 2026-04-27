import React from 'react'

function BottomFooter() {
  return (
    <div className='w-full bg-gray-900 text-gray-300 py-3 sm:py-4 md:py-5 mt-auto'>
        <div className='max-w-7xl mx-auto px-4 sm:px-5 md:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-3'>
            <p className='text-xs sm:text-sm md:text-base text-center sm:text-left'>
                Copyright © 2026 skill Bridge. All Rights Reserved.
            </p>
            <div className='flex flex-wrap items-center justify-center gap-2 sm:gap-3 md:gap-4 text-xs sm:text-sm'>
                <a href='#' className='hover:text-white transition-colors'>Terms & Conditions</a>
                <span className='hidden sm:inline text-gray-500'>|</span>
                <a href='#' className='hover:text-white transition-colors'>Privacy Policy</a>
                <span className='hidden sm:inline text-gray-500'>|</span>
                <a href='#' className='hover:text-white transition-colors'>Cookies</a>
            </div>
        </div>
    </div>
  )
}

export default BottomFooter