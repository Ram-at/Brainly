import { useEffect, useState } from "react";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { CreateContentModal } from "../components/CreateContentModal";
import { PlusIcon } from "../components/Icons/PlusIcon";
import { ShareIcon } from "../components/Icons/ShareIcon";
import { Sidebar } from "../components/Sidebar";
import { BACKEND_URL } from "../config";
import axios from "axios";
import { ShareBrain } from "../components/ShareBrain";
import { data, useNavigate } from "react-router-dom";


// Type for content data
export interface User {
  _id: string;
  username: string;
}

export interface ContentItem {
  _id: string;
  link: string;
  title: string;
  type: "youtube" | "twitter";
  tags: string[];
  userId: User;
  __v: number;
}

function Dashboard() {
  const [modalOpen, setModalOpen] = useState(false);
  const [displayData, setDisplayData] = useState<ContentItem[]>([]);
  const [share , setShare ] = useState(false);
   const navigate = useNavigate();

  const handleLogout = ()=>{
   
    localStorage.removeItem("token");
      navigate("/signin")
    
  }

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`${BACKEND_URL}/api/v1/content`, {
          headers: {
            authorization: `${localStorage.getItem("token")}`,
          },
        });
        console.log("API response:", response.data.message);
        setDisplayData(response.data.message);
      } catch (err) {
        console.error("Error fetching content:", err);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-[220px] bg-white shadow-lg">
        <Sidebar />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col p-6">
        {/* Top Right Action Buttons */}
        <div className="flex justify-end gap-4 mb-6">
          <CreateContentModal open={modalOpen} onClose={() => setModalOpen(false)} />

          <Button
            onClick={() => setModalOpen(true)}
            varient="primary"
            text="Add content"
            startIcon={<PlusIcon />}
          />
          <ShareBrain/>
           <Button
            onClick={() => handleLogout()}
            varient="primary"
            text="Logout"
            
          />
          
          

          
        </div>

        {/* Cards Section */}
        <div className="flex gap-4 flex-wrap">
          {displayData.length === 0 ? (
            <p>No content available</p>
          ) : (
            displayData.map((item) => (

              <div key={item._id}>
                <Card
                key={item._id}
                id={item._id}
                title={item.title}
                type={item.type}
                link={item.link}
                onDelete={async (id)=>{
                 try {
  const response = await axios.delete(`${BACKEND_URL}/api/v1/content`, {
    headers: {
      authorization: `${localStorage.getItem("token")}`,
    },
    data: {
      deleteId: id, // body data
    },
  });

  alert( response.data.message);
  window.location.reload();
} catch (err) {
  console.error("Error deleting content:", err);
}

                }}
              />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
