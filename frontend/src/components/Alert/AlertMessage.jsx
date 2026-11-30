import {
  AiOutlineCheckCircle,
  AiOutlineCloseCircle,
  AiOutlineLoading3Quarters,
} from "react-icons/ai";

const styles = {
  error: {
    Icon: AiOutlineCloseCircle,
    cls: "border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300",
  },
  success: {
    Icon: AiOutlineCheckCircle,
    cls: "border-green-200 bg-green-50 text-green-700 dark:border-green-900 dark:bg-green-950/40 dark:text-green-300",
  },
  loading: {
    Icon: AiOutlineLoading3Quarters,
    cls: "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-300",
  },
};

const AlertMessage = ({ type = "success", message }) => {
  const { Icon, cls } = styles[type] || styles.success;

  return (
    <div role="alert" className={`mb-4 flex items-center gap-3 rounded-xl border px-4 py-3 text-sm font-medium ${cls}`}>
      <Icon className={`shrink-0 text-lg ${type === "loading" ? "animate-spin" : ""}`} />
      <span>{message}</span>
    </div>
  );
};

export default AlertMessage;