import { useState } from "react";
import { useLoaderData, useNavigate } from "react-router-dom";
import ItemInfo from "../../components/Item/ItemInfo";
import { Button, FormControl } from "react-bootstrap";
import axios from "axios";
import Pagination from "../../components/Pagination/Pagination";
import "./ItemListPage.css";
import type { Product } from "../../interfaces/interfaces";

function ItemListPage() {
  const navigate = useNavigate();
  const loadedItems = useLoaderData() as Product[];

  const [products, setProducts] = useState<Product[]>(loadedItems);

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(8);

  const [searchTerm, setSearchTerm] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<number | string | null>(
    null
  );

  const handleNavigate = () => navigate("/add");

  const handleEdit = (id: number | string) => navigate(`/edit/${id}`);

  const initiateDelete = (id: number | string) => {
    setItemToDelete(id);
    setShowDeleteModal(true);
  };

  const cancelDelete = () => {
    setShowDeleteModal(false);
    setItemToDelete(null);
  };

  const confirmDelete = () => {
    if (itemToDelete !== null) {
      setProducts((prev) => prev.filter((p) => p.id !== itemToDelete));
      axios.delete(
        `https://dashboard-i552.onrender.com/api/items/${itemToDelete}`,
        {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        }
      );
      setShowDeleteModal(false);
      setItemToDelete(null);
    }
  };

  const filteredProducts = products.filter((product) => {
    if (searchTerm === "") return product;
    return product.name?.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredProducts.slice(
    indexOfFirstItem,
    indexOfLastItem
  );

  return (
    <div>
      <div className="itemContainer w-100 ">
        <FormControl
          type="search"
          placeholder="Search product by name"
          className="searchInput d-block m-auto mb-5"
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1);
          }}
        />
        <Button
          className="addItem d-block bg-orange border-0 ml-auto mb-5"
          onClick={handleNavigate}
        >
          ADD NEW PRODUCT
        </Button>

        <div className="row  g-40  justify-content-between">
          {currentItems.map((product) => (
            <div key={product.id} className="fit-content">
              <ItemInfo
                product={product}
                onDelete={initiateDelete}
                onEdit={handleEdit}
              />
            </div>
          ))}

          <div className="w-100">
            <Pagination
              totalItems={filteredProducts.length}
              itemsPerPage={itemsPerPage}
              currentPage={currentPage}
              onPageChange={setCurrentPage}
            />
          </div>

          {showDeleteModal && (
            <div className="custom-modal-overlay">
              <div className="custom-modal-content">
                <h4 className="text-uppercase text-center mb-4 fw-bold fs-5">
                  Are you sure you want to delete the product?{" "}
                </h4>
                <div className="btnContainer d-flex justify-content-between gap-4">
                  <Button
                    onClick={confirmDelete}
                    className="btnModal bg-orange border-0"
                  >
                    Yes
                  </Button>
                  <Button
                    onClick={cancelDelete}
                    className="btnModal bg-orange border-0"
                  >
                    No
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ItemListPage;
