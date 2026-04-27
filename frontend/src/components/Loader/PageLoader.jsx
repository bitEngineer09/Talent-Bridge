import React from 'react'
import { Tailspin } from 'ldrs/react'
import 'ldrs/react/Tailspin.css'

const PageLoader = () => {
    return (
        <div className="flex items-center justify-center w-full h-full">
            <Tailspin
                size="23"
                stroke="5"
                speed="0.9"
                color="pink"
            />
        </div>
    )
}

export default PageLoader;