import { isRejected } from "@reduxjs/toolkit";
import { toast } from "react-toastify";

const extractErrorMessage = (action) => {
  const payload = action.payload;

  if (typeof payload === "string" && payload.trim()) {
    return payload;
  }

  if (payload && typeof payload === "object") {
    if (typeof payload.message === "string" && payload.message.trim()) {
      return payload.message;
    }
    if (typeof payload.error === "string" && payload.error.trim()) {
      return payload.error;
    }
    if (Array.isArray(payload.errors) && payload.errors.length > 0) {
      return payload.errors.join(", ");
    }
  }

  if (action.error?.message && action.error.message !== "Rejected") {
    return action.error.message;
  }

  return "Something went wrong. Please try again.";
};

const errorToastMiddleware = () => (next) => (action) => {
  if (isRejected(action)) {
    const message = extractErrorMessage(action);
    toast.error(message, { toastId: message });
  }
  return next(action);
};

export default errorToastMiddleware;
