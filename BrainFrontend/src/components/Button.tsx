import type { ReactElement } from "react"

interface ButtonProps {
    varient:"primary" | "secondary",
    text:string,
    startIcon?:ReactElement,
    onClick?:()=>void

}
const varientStyles = {
      primary: "bg-[#5046E4] text-white  px-10 py-3 m-3  ",
  secondary: "bg-[#C1C5F1] text-[#443DAC]  px-10 py-3 m-3 ",
}
const defaultStyles = "rounded-md font-light cursor-pointer "


export const Button = (props:ButtonProps) => {
  return <button onClick={props.onClick} className={`${varientStyles[props.varient]} ${defaultStyles}`}>
            <div className="flex items-center ">
                {props.startIcon}
                <div className="pl-2 pr-2">
                    {props.text}
                </div>

            </div>
  </button>
    
  
}
