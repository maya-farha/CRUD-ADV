import { useState } from "react";
import { Button, Image, Nav } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import "./Sidebar.css";
import type { UserData } from "../../interfaces/interfaces";

const Sidebar = () => {
  const navigate = useNavigate();
  const defaultImage = "/assets/imgs/guest.jpg";
  const [user] = useState<UserData>(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      try {
        return JSON.parse(storedUser);
      } catch (error) {
        console.error("Error parsing JSON:", error);
      }
    }

    return {
      first_name: "Guest",
      last_name: "User",
      profile_image: defaultImage,
    };
  });

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const handleImageError = (
    e: React.SyntheticEvent<HTMLImageElement, Event>
  ) => {
    e.currentTarget.src = defaultImage;
    e.currentTarget.onerror = null;
  };

  return (
    <div className="sidebar min-vh-100 flex-shrink-0 position-relative">
      <div className=" logoContainer text-center mb-54">
        <Image
          src="/assets/imgs/logo.png"
          alt="logo"
          className=" ps-3 "
        ></Image>
      </div>

      <div className="text-center mb-5">
        <Image
          src={user.profile_image_url || "/assets/imgs/guest.jpg"}
          roundedCircle
          style={{ width: "100px", height: "100px", objectFit: "cover" }}
          className="mb-3 shadow-sm"
          alt="Profile"
          onError={handleImageError}
        />
        <h2 className=" fs-17 fw-bold">
          {user.first_name} {user.last_name}
        </h2>
      </div>

      <div className="">
        <Nav className="flex-column gap-31 text-center">
          <div className="bg-orange py-2 rounded-1">
            <Image src="/assets/icons/items.png" alt="logo"></Image>
            <h2 className="d-inline fs-14 fw-medium mx-3">Products</h2>
          </div>
          <div className="">
            <Image src="/assets/icons/bookmark 1.png" alt="logo"></Image>
            <h2 className="d-inline fs-14 fw-medium mx-3">Favorites</h2>
          </div>
          <div className="">
            <Image src="/assets/icons/bookmark 1.png" alt="logo"></Image>
            <h2 className="d-inline fs-14 fw-medium mx-3">Order List</h2>
          </div>
        </Nav>
      </div>

      <Button
        className="position-absolute bottom-33 start-50 translate-middle-x bg-transparent border-0 text-black"
        onClick={handleLogout}
      >
        <h6 className="d-inline"> Logout</h6>
        <Image
          src="/assets/icons/sign-out.png"
          alt="Sign Out Icon"
          className="mx-2"
        />
      </Button>
    </div>
  );
};

export default Sidebar;
