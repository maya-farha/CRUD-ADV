import { useState, type FormEvent } from "react";
import FormBasic from "../../components/FormBasic/FormBasic";
import axios from "axios";
import type { FieldConfig, Question } from "../../interfaces/interfaces";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<Record<string, string>>({
    first_name: "",
    last_name: "",
    user_name: "",
    email: "",
    password: "",
    password_confirmation: "",
  });

  const [profileImage, setProfileImage] = useState<File | null>(null);

  const registerFields: FieldConfig[] = [
    {
      controlId: "text",
      type: "text",
      label: "Full Name",
      md: 12,
      subFields: [
        { controlId: "first_name", placeholder: "First Name", type: "text" },
        { controlId: "last_name", placeholder: "Last Name", type: "text" },
      ],
    },
    {
      controlId: "email",
      label: "Email",
      type: "email",
      placeholder: "Enter your email",
      md: 12,
    },

    {
      controlId: "text",
      type: "password",
      label: " password",
      md: 12,
      subFields: [
        { controlId: "password", placeholder: "Enter password", type: "text" },
        {
          controlId: "password_confirmation",
          placeholder: "Re-enter password",
          type: "text",
        },
      ],
    },
    {
      controlId: "profile_image",
      label: "Profile Image",
      type: "file",
      md: 12,
    },
  ];
  const confirm: Question = {
    question: "Do you have an account?",
    text: "Sign in",
    link: "/login",
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.type === "file") {
      const files = e.target.files;
      if (files && files.length > 0) {
        setProfileImage(files[0]);
      }
      
    } else {
      setFormData({
        ...formData,
        [e.target.id]: e.target.value,
      });
    }
  };

const handleRegisterSubmit = (e: FormEvent) => {
    e.preventDefault();

    const dataToSend = new FormData();

    Object.keys(formData).forEach((key) => {
        dataToSend.append(key, formData[key]);
    });

    if (profileImage) {
        dataToSend.append("profile_image", profileImage);
    }

    const autoUserName = `${formData.first_name}${formData.last_name}`

    dataToSend.set("user_name", autoUserName);
    console.log("Submitting...");

    axios.post(
        "https://dashboard-i552.onrender.com/api/register",
        dataToSend,
        {
            headers: {
                Accept: "application/json",
            },
        }
    )

    .then(response => {
        console.log("Success:", response.data);
        alert("Registration Successful!");
        navigate("/");
        localStorage.setItem("token", response.data.data.token);
        localStorage.setItem("user", JSON.stringify(response.data.data.user)); 
    })
    
    .catch(error => {
        let message = "an unexpected error occurred.";

        if (axios.isAxiosError(error)) {
            message = error.response?.data?.message || error.message; 
        } else if (error instanceof Error) {
            message = error.message;
        }
        alert("Registration Failed: " + message);
    });
};
  return (
    <FormBasic
      title="Sign Up"
      description="Fill in the following fields to create an account."
      submitText="Sign Up"
      fields={registerFields}
      formData={formData}
      handleInputChange={handleInputChange}
      handleSubmit={handleRegisterSubmit}
      confirm={confirm}
    />
  );
}

export default Register;
