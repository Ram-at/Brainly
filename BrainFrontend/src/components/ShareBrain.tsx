import React from "react";
import { useState } from "react";
import axios from "axios";
import { BACKEND_URL } from "../config";
import { Button } from "../components/Button";
import { ShareIcon } from "../components/Icons/ShareIcon";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

 const Modal = ({ open, onClose, title, children }: ModalProps) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-lg relative">
        <h2 className="text-xl font-semibold mb-4">{title}</h2>
        {children}
        <button
          onClick={onClose}
          className="absolute top-2 right-3 text-gray-500 hover:text-black text-lg"
        >
          ×
        </button>
      </div>
    </div>
  );
};






export const ShareBrain = () => {
  const [share, setShare] = useState(false);
  const [shareLink, setShareLink] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleShare = async () => {
    try {
      const response = await axios.post(
        `${BACKEND_URL}/api/v1/brain/share`,
        { share: !share }, // toggle share value
        {
          headers: {
            authorization: `${localStorage.getItem("token")}`,
          },
        }
      );

      setShare(!share); // update state
      setModalOpen(true); // open popup modal

      if (response.data?.ShareLink) {
        setShareLink(`${response.data.ShareLink}`);
      } else {
        setShareLink(null);
      }

      
    } catch (err) {
      console.error("Error sharing brain:", err);
    }
  };

  const copyToClipboard = () => {
    if (shareLink) {
      navigator.clipboard.writeText(shareLink);
      alert("Link copied to clipboard!");
    }
  };

  return (
    <>
      <Button
        varient="secondary"
        text={share ? "Disable sharing link" : "Get sharing link"}
        startIcon={<ShareIcon />}
        onClick={handleShare}
      />

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Share your brain">
        {share ? (
          <div className="flex flex-col gap-4">
            <p className="text-gray-700">This is your public share link:</p>
            <div className="flex items-center gap-2 bg-gray-100 p-2 rounded">
              <input
                type="text"
                value={shareLink ?? ""}
                readOnly
                className="bg-transparent flex-1 outline-none text-sm"
              />
              <Button
                varient="primary"
                text="Copy"
                onClick={copyToClipboard}
              />
            </div>
          </div>
        ) : (
          <p className="text-red-500">Sharing has been disabled.</p>
        )}
      </Modal>
    </>
  );
};

