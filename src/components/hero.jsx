import React from "react";
import sign from "../../src/assets/icons/signto.svg";
import speech from "../../src/assets/icons/speechto.svg";
import { HeroCard } from "../cards/heroCard";
import { Link } from "lucide-react";

function Hero() {
  const cardsdata = [
    {
      icon: sign,
      productname: "Sign-to-Speech",
      productdetail:
        "Use your camera to translate ASL gestures into text and speech in real-time. Perfect for communicating with others who don't know sign language.",
      button1: "Live Camera",
      button2: "Real-time Text",
      button3: "Audio Output",
      link:"/sign-to-speech"
    },
    {
      icon: speech,
      productname: "Speech-to-Sign",
      productdetail:
        "Type text and watch our avatar translate it into ASL gestures. Great for learning sign language or communicating with Deaf individuals.",
      button1: "Text Input",
      button2: "3D Avatar",
      button3: "ASL Animation",
        link:"/speech-to-sign"
    },
  ];

  return (
    <section>
      <div className="relative w-full min-h-[80vh] bg-cover bg-center px-4 sm:px-8 md:px-12 lg:px-20 flex items-center justify-center">
        <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-6 md:gap-10">
          {cardsdata.map((card, index) => (
            <HeroCard
              key={index}
              icon={card.icon}
              productname={card.productname}
              productdetail={card.productdetail}
              button1={card.button1}
              button2={card.button2}
              button3={card.button3}
              link={card.link}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;
