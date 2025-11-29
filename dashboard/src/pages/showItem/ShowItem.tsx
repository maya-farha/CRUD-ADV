import { useLoaderData } from "react-router-dom";
import "./ShowItem.css";
import type { Product } from "../../components/Item/ItemInfo";
import { Button, Card, Image } from "react-bootstrap";
import { useState } from "react";

function ShowItem() {
  const product = useLoaderData() as Product;
  const [imgError, setimgError] = useState(false);

  const currentImage = imgError
    ? "/assets/imgs/default.png"
    : product.image_url;

  const handleImageError = () => {
    setimgError(true);
  };

  const formatDateNative = (isoString: string) => {
    const datePart = isoString.substring(0, 10);
    return datePart.replace(/-/g, "/");
  };

  return (
    <div className="showItem">
      <Button
        className="rounded-circle border border-dark bg-white mb-76"
        href="/"
      >
        <Image src="/assets/icons/back.png"></Image>
      </Button>

      <Card className="border-0">
        <Card.Body className="p-0">
          <Card.Title className="fs-60 fw-semibold">{product.name}</Card.Title>

          <Card.Img
            className="itemImage d-block m-auto"
            src={currentImage}
            onError={handleImageError}
            alt="item-image"
          />

          <div>
            <div className="d-flex justify-content-between  align-items-center">
              <Card.Text className="mb-0">
                <span className=" fs-60 fw-semibold">Price:</span>
                <span className="fs-40 fw-medium gray"> {product.price}$</span>
              </Card.Text>

              <Card.Text className="mb-0">
                <span className="fs-60 fw-semibold"> Created: </span>
                <span className="fs-40 fw-medium gray">
                  {formatDateNative(product.created_at)}
                </span>
              </Card.Text>
            </div>

            <Card.Text className="text-center">
              <span className="fs-60 fw-semibold">updated_at: </span>
              <span className="fs-40 fw-medium gray">
                {formatDateNative(product.updated_at)}
              </span>
            </Card.Text>
          </div>
        </Card.Body>
      </Card>
    </div>
  );
}

export default ShowItem;
