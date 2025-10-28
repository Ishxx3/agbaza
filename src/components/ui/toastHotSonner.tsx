// toast.tsx
import { toast, Toaster, ToastPosition } from "react-hot-toast";

export function showToast(
  message: string,
  type: "success" | "error" = "success",
  position: ToastPosition = "top-right"
) {
  const options = { position };

  if (type === "success") {
    toast.success(message, options);
  } else {
    toast.error(message, options);
  }
}

export function ToastProviderHotSonner() {
  return <Toaster />;
}
