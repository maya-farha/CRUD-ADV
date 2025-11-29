import { type FormEvent, type ChangeEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import FormBasic from "../../components/FormBasic/FormBasic";
import type { FieldConfig, Question } from "../../interfaces/interfaces";

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState<Record<string, string>>({
    email: "",
    password: "",
  });

  const loginFields: FieldConfig[] = [
    {
      controlId: "email",
      label: "Email",
      type: "email",
      placeholder: "Enter your email",
      md: 12,
    },
    {
      controlId: "password",
      label: "Password",
      type: "password",
      placeholder: "Enter your password",
      md: 12,
    },
  ];

  const confirm: Question = {
    question: "Don’t have an account? ",
    text: "Create one",
    link: "/register",
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData({
      ...formData,
      [id]: value,
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    axios
      .post("https://dashboard-i552.onrender.com/api/login", formData)

      .then((response) => {
        const token = response.data.token;
        const user = response.data.user;

        if (!token) {
          alert("Login succeeded but no token was found!");
          return;
        }

        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(user));

        alert("Login Successful!");
        navigate("/");
      })

      .catch((error) => {
        let errorMessage = "Unexpected Error";

        if (axios.isAxiosError(error) && error.response) {
          const serverData = error.response.data;

          if (serverData) {
            errorMessage =
              serverData.message ||
              serverData.error ||
              serverData.msg ||
              `error in server status code${error.response.status} (${
                error.response.statusText || "Unauthorized"
              })`;
          } 
          else {
            errorMessage = `error in server status code${
              error.response.status
            } (${error.response.statusText || "Unauthorized"})`;
          }
        } else if (error instanceof Error) {
          errorMessage = error.message;
        }
        alert("login falid : " + errorMessage);
      });
  };

  return (
    <FormBasic
      title="SIGN IN"
      description="Enter your credentials to access your account"
      submitText="Sign In"
      fields={loginFields}
      formData={formData}
      handleInputChange={handleInputChange}
      handleSubmit={handleSubmit}
      confirm={confirm}
    />
  );
};

export default Login;
