import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import FormItem from "../../components/FormItem/FormItem";
import { Button, Image } from "react-bootstrap";

function Edit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [itemData, setItemData] = useState<Record<string, any> | null>(null);

  useEffect(() => {
    const fetchData = () => {
      axios
        .get(`https://dashboard-i552.onrender.com/api/items/${id}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            Accept: "application/json",
          },
        })
        .then((response) => {
          setItemData(response.data);
        })
        .catch((error) => {
          console.error("Error fetching data:", error);
        });
    };

    if (id) fetchData();
  }, [id]);

  const handleUpdate = async (formDataFromRef: Record<string, any>) => {
    const dataToSend = new FormData();

    dataToSend.append("_method", "PUT");

    Object.keys(formDataFromRef).forEach((key) => {
      const value = formDataFromRef[key];
      if (value !== null && value !== undefined) {
        dataToSend.append(key, value);
      }
    });

    try {
      const response = await axios.post(
        `https://dashboard-i552.onrender.com/api/items/${id}`,
        dataToSend,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log("Update Success:", response.data);
      alert("Updated successfully!");
      navigate("/items");
    } catch (error) {
      console.error("Error updating:", error);
      alert("Failed to update item.");
    }
  };

  const formInputs = [
    { label: "Name", name: "name", type: "text", placeholder: "Item Title" },
    { label: "Price", name: "price", type: "number", placeholder: "0.00" },
    { label: "Image", name: "image_url", type: "file" },
  ];
  if (!itemData) {
    return (
      <div className="d-flex justify-content-center mt-5 pt-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }
  return (
    <div className="container mt-5">
      <Button
        className="rounded-circle border border-dark bg-white mb-76"
        href="/"
      >
        <Image src="/assets/icons/back.png"></Image>
      </Button>
      <h1 className="fs-60 fw-semibold mb-76">Edit Item</h1>
      <FormItem
        inputs={formInputs}
        submit="Save Changes"
        dataHandle={handleUpdate}
        initialValues={itemData}
      />
    </div>
  );
}

export default Edit;
