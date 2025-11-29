import { useState } from "react";
import { Button, Image } from "react-bootstrap";
import { useNavigate } from "react-router-dom"; // 1. Import useNavigate
import "./ItemInfo.css";
import type { ItemProp } from "../../interfaces/interfaces";

const FALLBACK_IMAGE_URL = "/assets/imgs/default.png";


function ItemInfo({ product, onDelete, onEdit }: ItemProp) {
  const navigate = useNavigate();

  const [isHovered, setIsHovered] = useState(false);
  const [imageLoadError, setImageLoadError] = useState(false);

  const { id, name, image_url } = product;

  const handleImageError = () => {
    setImageLoadError(true);
  };

  const handleCardClick = () => {
    navigate(`/show/${id}`);
  };

  const currentImageUrl = imageLoadError ? FALLBACK_IMAGE_URL : image_url;

  return (
    <div
      className={`product-card ${isHovered ? "hovered" : ""} border-0 `}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleCardClick} 
    >
      <Image 
        src={currentImageUrl}
        alt={name}
        onError={handleImageError}
        className="card-image"
      ></Image>

      <div className="overlay-buttons-container">
        {isHovered && (
          <div>
            <p className="itemName text-center fw-medium">{name}</p>
            <div className="text-center">
               
              <Button
                onClick={(e) => {
                  e.stopPropagation();
                  onEdit(id);
                }}
                className="bg-orange border-0"
              >
                Edit
              </Button>

              <Button
                onClick={(e) => {
                  e.stopPropagation(); 
                  onDelete(id);
                }}
                className="bg-red border-0 ms-2"
              >
                Delete
              </Button>
              
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ItemInfo;
