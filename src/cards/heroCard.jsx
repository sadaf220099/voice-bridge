import React, { useState } from 'react'
import { Icon } from '@iconify/react'
import Button from '../shared/button'
import SignToSpeechApp from '../components/signTo'
import { useNavigate } from 'react-router-dom'
 

export const HeroCard = ({ productname, productdetail, icon, button1, button2, button3 ,link}) => {
    const [showApp, setShowApp] = useState(false)
    const navigate = useNavigate();

                // const handleButtonClick = () => {
                //     setShowApp(true)
                // }
                // if (showApp) {
                //     return <SignToSpeechApp/>
                // }
    const handleButtonClick = () => {
        navigate(link);
    }
    return (
        <div className="w-[502px] h-[320px] p-8 mx-auto border border-white/40 bg-[white] hover:bg-[#0A2B47] rounded-2xl shadow-lg group cursor-pointer">
            <img src={icon} className="w-20 h-20 mx-auto p-3 " />
            <div className='text-black group-hover:text-[white]'>
                <h2 className="text-xl font-bold text-center">
                    {productname}
                </h2>
                
                <p className="text-md text-center px-2 py-3">
                    {productdetail}
                </p>
            </div>
            <div className="flex justify-center gap-5">
                <Button
                    className="btn-primary w-[95px] text-xs text-white transition-colors"
                    text={button1}
                    onClick={handleButtonClick}
                />
                <Button
                    className="btn-primary w-[101px] text-xs text-white transition-colors"
                    text={button2}
                    onClick={handleButtonClick}
                />
                <Button
                    className="btn-primary w-[104px] text-xs text-white transition-colors"
                    text={button3}
                    onClick={handleButtonClick}
                />
            </div>
        </div>
    )
}