"use client";

import { useState } from "react";

export const ContactModal = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleModal = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="relative">
      <button
        onClick={toggleModal}
        className="flex flex-row items-center my-[15px] cursor-pointer text-gray-200 hover:text-[rgb(112,66,248)] transition"
      >
        <span className="text-[15px] ml-[6px]">Contact Me</span>
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-[#030014] rounded-lg shadow-lg p-6 w-80">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">Contact Me</h3>
              <button
                onClick={toggleModal}
                className="text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>
            <div className="flex flex-col gap-4">
              <a
                href="tel:+917093185747"
                className="flex items-center p-3 bg-[rgba(112,66,248,0.1)] rounded-lg hover:bg-[rgba(112,66,248,0.2)] transition"
              >
                <span className="ml-2">📞 +91 7093185747</span>
              </a>
              <a
                href="mailto:abhiprofessional2005@gmail.com?subject=Contact%20from%20Portfolio"
                className="flex items-center p-3 bg-[rgba(112,66,248,0.1)] rounded-lg hover:bg-[rgba(112,66,248,0.2)] transition"
              >
                <span className="ml-2">✉️ abhiprofessional2005@gmail.com</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};