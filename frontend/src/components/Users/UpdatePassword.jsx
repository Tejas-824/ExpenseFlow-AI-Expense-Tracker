import { useState } from "react";
import { AiOutlineLock } from "react-icons/ai";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { changePasswordAPI } from "../../services/users/userService";
import { logoutAction } from "../../redux/slice/authSlice";
import AlertMessage from "../Alert/AlertMessage";

const validationSchema = Yup.object({
  currentPassword: Yup.string().required("Current password is required"),
  newPassword: Yup.string()
    .min(6, "Password must be at least 6 characters long")
    .required("New password is required"),
});

const inputWrap =
  "flex items-center border border-gray-300 rounded-xl px-4 py-3 focus-within:border-teal-400 focus-within:ring-2 focus-within:ring-teal-100 transition";

const UpdatePassword = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [status, setStatus] = useState({ loading: false, success: false, error: "" });

  const formik = useFormik({
    initialValues: { currentPassword: "", newPassword: "" },
    validationSchema,
    onSubmit: async (values, { resetForm }) => {
      setStatus({ loading: true, success: false, error: "" });
      try {
        await changePasswordAPI(values);
        resetForm();
        setStatus({ loading: false, success: true, error: "" });
        setTimeout(() => {
          dispatch(logoutAction());
          navigate("/login");
        }, 1500);
      } catch (err) {
        setStatus({
          loading: false,
          success: false,
          error: err?.response?.data?.message || "Password update failed",
        });
      }
    },
  });

  const field = (name, label, placeholder) => (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-2">
        {label}
      </label>
      <div className={inputWrap}>
        <AiOutlineLock className="text-teal-500 mr-3 text-xl" />
        <input
          id={name}
          type="password"
          autoComplete={name === "currentPassword" ? "current-password" : "new-password"}
          placeholder={placeholder}
          {...formik.getFieldProps(name)}
          className="w-full outline-none bg-transparent text-gray-700 placeholder:text-gray-400"
        />
      </div>
      {formik.touched[name] && formik.errors[name] && (
        <span className="text-xs text-red-500 mt-1 block">{formik.errors[name]}</span>
      )}
    </div>
  );

  return (
    <div>
      {status.loading && <AlertMessage type="loading" message="Updating password..." />}
      {status.error && <AlertMessage type="error" message={status.error} />}
      {status.success && (
        <AlertMessage type="success" message="Password updated. Please login again." />
      )}

      <form onSubmit={formik.handleSubmit} className="space-y-5">
        {field("currentPassword", "Current Password", "Enter current password")}
        {field("newPassword", "New Password", "Enter new password")}
        <button
          type="submit"
          disabled={status.loading}
          className={`w-full py-3 rounded-xl font-semibold text-white transition ${
            status.loading ? "bg-teal-300 cursor-not-allowed" : "bg-teal-500 hover:bg-teal-600"
          }`}
        >
          {status.loading ? "Updating..." : "Change Password"}
        </button>
      </form>
    </div>
  );
};

export default UpdatePassword;