import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { FaEnvelope, FaLock } from "react-icons/fa";
import { loginAPI } from "../../services/users/userService";
import { loginAction } from "../../redux/slice/authSlice";
import AlertMessage from "../Alert/AlertMessage";
import AuthLayout from "./AuthLayout";
import Field from "../ui/Field";

const validationSchema = Yup.object({
  email: Yup.string().email("Invalid email address").required("Email is required"),
  password: Yup.string().required("Password is required"),
});

const LoginForm = () => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const formik = useFormik({
    initialValues: { email: "", password: "" },
    validationSchema,
    onSubmit: async (values) => {
      setLoading(true);
      setError("");
      try {
        const data = await loginAPI(values);
        dispatch(loginAction(data));
      } catch (err) {
        setError(err?.response?.data?.message || "Login failed");
        setLoading(false);
      }
    },
  });

  const err = (name) => formik.touched[name] && formik.errors[name];

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Log in to continue to ExpenseFlow"
      footer={
        <>
          Don&apos;t have an account?{" "}
          <Link to="/register" className="font-semibold text-teal-600 hover:underline">
            Sign up
          </Link>
        </>
      }
    >
      {error && <AlertMessage type="error" message={error} />}

      <form onSubmit={formik.handleSubmit} className="space-y-5" noValidate>
        <Field id="email" label="Email" icon={FaEnvelope} type="email" placeholder="you@example.com" autoComplete="email" error={err("email")} {...formik.getFieldProps("email")} />
        <Field id="password" label="Password" icon={FaLock} type="password" placeholder="Enter your password" autoComplete="current-password" error={err("password")} {...formik.getFieldProps("password")} />
        <button type="submit" disabled={loading} className="btn-primary w-full">
          {loading ? "Logging in..." : "Log in"}
        </button>
      </form>
    </AuthLayout>
  );
};

export default LoginForm;