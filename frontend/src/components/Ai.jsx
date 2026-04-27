import { BiSupport } from "react-icons/bi";
import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom';
function Ai() {
    const [showSearch , setShowSearch] = useState("")
    const navigate = useNavigate();

    function speak(message) {
        const utterence = new SpeechSynthesisUtterance(message)
        window.speechSynthesis.speak(utterence);
    }
    const speechRecognition = window.speechRecognition|| window.webkitSpeechRecognition
    const recoginiton = new speechRecognition();
    if(!recoginiton){
        console.log("Not supported");
    }

    recoginiton.onresult = (e) =>{
        const transcript = e.results[0][0]?.transcript.trim();
        if(transcript.toLowerCase().includes("search") && transcript.toLowerCase().
        includes("open") && !showSearch){
        speak("opening search");
        setShowSearch(true);
        navigate("/services")

    }else if(transcript.toLowerCase().includes("search") && transcript.toLowerCase().
        includes("close") && showSearch){
            speak("closing search");
            setShowSearch(false);
        }

    else if(transcript.toLowerCase().includes("report") || transcript.toLowerCase().
        includes("report") || transcript.toLowerCase().includes("products") || 
    transcript.toLowerCase().includes("products")){
        speak("opening report page");
        navigate("/report")
    }
    else if(transcript.toLowerCase().includes("profile ") ||  transcript.toLowerCase().
        includes("profile page")){
            speak("opening profile  page");
            navigate("/dashboard/profile ");
            setShowSearch(false);
        }

        else if(transcript.toLowerCase().includes("home") ||  transcript.toLowerCase().
        includes("homepage")){
            speak("opening home page");
            navigate("/");
            setShowSearch(false);
        }
        else if(transcript.toLowerCase().includes("cart") ||  transcript.toLowerCase().
        includes("cartpage")){
            speak("opening cart page");
            navigate("/cart");
            setShowSearch(false);
        }
        else if(transcript.toLowerCase().includes("contact")){
            speak("opening contact page");
            navigate("/contact");
            setShowSearch(false);
        }
        else if(transcript.toLowerCase().includes("order") ||  transcript.toLowerCase().
        includes("myorders") || transcript.includes("orders") || transcript.toLowerCase().
        includes("my order")){
            speak("opening your order page");
            navigate("/order");
            setShowSearch(false);
        }
        else{
            toast.error("try again")
        }
    }
  return (
    <div className='fixed lg:bottom-[20px] md:bottom-[40px] bottom-[80px] right-[2%]'>
        <BiSupport  className='w-[70px] h-[70px] animate-[bounceSlow_5s_ease-in-out_infinite]
        rounded-[50%]  text-gray-400 hover:bg-gray-600 hover:text-white border cursor-pointer
        hover:scale-120 duration-300' 
        onClick={() =>recoginiton.start()} />
    </div>
  )
}

export default Ai