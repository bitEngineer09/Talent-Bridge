import React from 'react'
import { Tailspin } from 'ldrs/react'
import 'ldrs/react/Tailspin.css'

const ButtonLoader = () => {
    return (
        <Tailspin
            size="23"
            stroke="5"
            speed="0.9"
            color="white"
        />
    )
}

export default ButtonLoader