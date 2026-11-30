import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { loginAction } from "../../redux/slice/authSlice";
import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";
import { registerAPI } from "../../services/users/userService";
import AlertMessage from "../Alert/AlertMessage";
import AuthLayout from "./AuthLayout";
import Field from "../ui/Field";

const validationSchema = Yup.object({
  username: Yup.string().trim().required("Username is required"),
  email: Yup.string().email("Invalid email address").required("Email is required"),
  password: Yup.string().min(6, "At least 6 characters").required("Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords must match")
    .required("Please confirm your password"),
});

const RegistrationForm = () => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const formik = useFormik({
    initialValues: { username: "", email: "", password: "", confirmPassword: "" },
    validationSchema,
    onSubmit: async ({ confirmPassword, ...userData }) => {
      setLoading(true);
      setError("");
      try {
        const data = await registerAPI(userData);
        dispatch(loginAction(data));
      } catch (err) {
        setError(err?.response?.data?.message || "Something went wrong");
        setLoading(false);
      }
    },
  });

  const err = (name) => formik.touched[name] && formik.errors[name];

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start tracking your money in under a minute"
      footer={
        <>
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-teal-600 hover:underline">
            Log in
          </Link>
        </>
      }
    >
      {error && <AlertMessage type="error" message={error} />}

      <form onSubmit={formik.handleSubmit} className="space-y-5" noValidate>
        <Field id="username" label="Username" icon={FaUser} placeholder="Choose a username" autoComplete="username" error={err("username")} {...formik.getFieldProps("username")} />
        <Field id="email" label="Email" icon={FaEnvelope} type="email" placeholder="you@example.com" autoComplete="email" error={err("email")} {...formik.getFieldProps("email")} />
        <Field id="password" label="Password" icon={FaLock} type="password" placeholder="At least 6 characters" autoComplete="new-password" error={err("password")} {...formik.getFieldProps("password")} />
        <Field id="confirmPassword" label="Confirm password" icon={FaLock} type="password" placeholder="Repeat your password" autoComplete="new-password" error={err("confirmPassword")} {...formik.getFieldProps("confirmPassword")} />
        <button type="submit" disabled={loading} className="btn-primary w-full">
          {loading ? "Creating account..." : "Create account"}
        </button>
      </form>
    </AuthLayout>
  );
};

export default RegistrationForm;