import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Field = ({ label, icon: Icon, error, type = "text", id, ...props }) => {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";

  return (
    <div>
      <label htmlFor={id} className="label">
        {label}
      </label>
      <div className="relative">
        {Icon && (
          <Icon className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        )}
        <input
          id={id}
          type={isPassword && show ? "text" : type}
          {...props}
          className={`input ${Icon ? "pl-10" : ""} ${isPassword ? "pr-11" : ""} ${
            error ? "border-red-400 focus:border-red-500 focus:ring-red-500/15" : ""
          }`}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            aria-label={show ? "Hide password" : "Show password"}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          >
            {show ? <FaEyeSlash /> : <FaEye />}
          </button>
        )}
      </div>
      {error && <p className="error-text">{error}</p>}
    </div>
  );
};

export default Field;