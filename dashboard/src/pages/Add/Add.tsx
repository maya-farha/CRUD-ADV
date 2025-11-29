import { Button, Image } from "react-bootstrap";
import { type AddItem, type Input } from "../../interfaces/interfaces";
import FormItem from "../../components/FormItem/FormItem";
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Add() {
  const navigate = useNavigate();
  const [data, setData] = useState<AddItem>({
    name: "",
    price: 0,
    image: null,
  });

  useEffect(() => {
    axios
      .post("https://dashboard-i552.onrender.com/api/items", data, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          Accept: "application/json",
          "Content-Type": "multipart/form-data",
        },
      })
      .then((res) => {
        console.log(res);
        navigate("/items");
      })
      .catch((err) => console.log(err));
    console.log(data);
  }, [data]);

  const inputs: Array<Input> = [
    {
      name: "name",
      label: "Name",
      type: "text",
      placeholder: "name Item",
    },
    {
      name: "price",
      label: "Price",
      type: "number",
      placeholder: "price item",
    },
    {
      name: "image",
      label: "Image",
      type: "file",
      placeholder: "Item Image",
    },
  ];

  const dataHandle = (data: AddItem) => {
    setData(data);
  };

  return (
    <div className="container mt-5">
      <Button
        className="rounded-circle border border-dark bg-white mb-76"
        href="/"
      >
        <Image src="/assets/icons/back.png"></Image>
      </Button>
      <h1 className="fs-60 fw-semibold mb-76 ">ADD NEW ITEM</h1>
      <FormItem
        inputs={inputs}
        dataHandle={dataHandle}
        submit="save"
      ></FormItem>
    </div>
  );
}

export default Add;
