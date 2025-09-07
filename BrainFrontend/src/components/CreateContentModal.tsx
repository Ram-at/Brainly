import { useState } from "react";
import { Button } from "./Button";
import { CrossIcon } from "./Icons/CrossIcon";
import axios from "axios";
import { BACKEND_URL } from "../config";
import { useNavigate } from "react-router-dom";



export const CreateContentModal = ({ open, onClose }:{open:boolean, onClose:()=>void}) => {
  const navigate = useNavigate();
  const [contentData , setContentData] = useState({
    link:"",
    type:"",
    title:""
  });
 function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
  const { name, value } = e.target;
  // Use name and value to update state, for example:
  setContentData((prev) => ({ ...prev, [name]: value }));
}

const handleSubmit = async () => {
  console.log(contentData)
  try {
    const response = await axios.post(
      BACKEND_URL + "/api/v1/content",
      contentData, 
      {
        headers: {
          Authorization: `${localStorage.getItem("token")}`,
        },
      }
    );
    
    console.log(response.data); // optional: to see the response
    
  } catch (error) {
    console.error("Error submitting content:", error);
  }
  finally{
    onClose();
    window.location.reload();
  }
};


  return (
    <>
      {open && (
        <div className="h-screen w-screen fixed top-0 left-0 bg-black/70 z-50 flex justify-center items-center">
          <div className="bg-white p-6 rounded shadow-lg relative min-w-[300px]">
            <div className="absolute top-2 right-2 cursor-pointer" onClick={onClose}>
              <CrossIcon />
            </div>
           <input
            type="text"
            name="title"
            value={contentData.title}
            onChange={handleChange}
            placeholder="title"
            className="w-full px-4 py-2 border rounded mb-2"
          />
            <input
            type="text"
            name="type"
            value={contentData.type}
            onChange={handleChange}
            placeholder="type"
            className="w-full px-4 py-2 border rounded mb-2"
          />
            <input
            type="text"
            name="link"
            value={contentData.link}
            onChange={handleChange}
            placeholder="link"
            className="w-full px-4 py-2 border rounded mb-2"
          />
            <Button text="Submit" varient="primary"  onClick={()=>{
              handleSubmit();
            }}/>
          </div>
        </div>
      )}
    </>
  );
};

export const Input = ({
  onChange,
  placeholder,
}: {
  onChange: () => void;
  placeholder: string;
}) => {
  return (
    <div>
      <input
        className="px-4 py-2 border rounded m-2 w-full"
        type="text"
        placeholder={placeholder}
        onChange={onChange}
      /> 
    </div>
  );
};
