import React, { useState } from "react";
import { CheckCircle2, X } from "lucide-react";

const Toast = ({ message, type = "success", onClose }) => {
  return (
    <div className="fixed top-4 right-4 z-50 animate-fade-in">
      <div
        className={`flex items-center space-x-3 px-6 py-4 rounded-xl shadow-2xl border-2 ${
          type === "success"
            ? "bg-green-50 border-green-500 text-green-900"
            : type === "error"
              ? "bg-red-50 border-red-500 text-red-900"
              : "bg-blue-50 border-blue-500 text-blue-900"
        }`}
      >
        {type === "success" && (
          <CheckCircle2 className="h-5 w-5 text-green-600" />
        )}
        <span className="font-semibold">{message}</span>
        <button
          onClick={onClose}
          className="ml-4 hover:opacity-70 transition-opacity"
        >
          <X className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
};

export default Toast;
