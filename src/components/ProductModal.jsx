import axios from "axios";
import { useEffect, useState } from "react";
const API_BASE = import.meta.env.VITE_API_BASE
const API_PATH = import.meta.env.VITE_API_PATH

function ProductModal({
  templateProduct,
  modalType,
  getProducts,
  closeProductModal
}) {
  const [tempProduct, setTempProduct] = useState(templateProduct)
  useEffect(() => {
    setTempProduct(templateProduct);
  }, [templateProduct])
  const handleModalChange = (e) => {
    const { name, value, checked, type } = e.target;
    setTempProduct(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleModalImageChange = (index, value) => {
    setTempProduct(prev => {
      const newImagesUrl = [...prev.imagesUrl];
      newImagesUrl[index] = value;

      if (value !== "" && index === newImagesUrl.length - 1 && newImagesUrl.length < 5) {
        newImagesUrl.push('');
      }

      if (value === "" && newImagesUrl.length > 1 && newImagesUrl[newImagesUrl.length - 1] === "") {
        newImagesUrl.pop();
      }
      return { ...prev, imagesUrl: newImagesUrl };
    });
  }
  const handleAddImage = () => {
    setTempProduct(prev => {
      const newImagesUrl = [...prev.imagesUrl];
      newImagesUrl.push('');
      return { ...prev, imagesUrl: newImagesUrl };
    });
  }
  const handleRemoveImage = () => {
    setTempProduct(prev => {
      const newImagesUrl = [...prev.imagesUrl];
      newImagesUrl.pop();
      return { ...prev, imagesUrl: newImagesUrl };
    });
  }
  const deleteProduct = async (id) => {
    try {
      const res = await axios.delete(`${API_BASE}/api/${API_PATH}/admin/product/${id}`);
      console.log(res);
      getProducts();
      closeProductModal();
    } catch (error) {
      console.log(error.response);
    }
  }
  const updateProduct = async (id) => {
    let url = `${API_BASE}/api/${API_PATH}/admin/product`;
    let method = "post";

    if (modalType === "edit") {
      url = `${API_BASE}/api/${API_PATH}/admin/product/${id}`;
      method = "put";
    }

    const productData = {
      data: {
        ...tempProduct,
        origin_price: Number(tempProduct.origin_price),
        price: Number(tempProduct.price),
        is_enabled: tempProduct.is_enabled ? 1 : 0,
        imagesUrl: tempProduct.imagesUrl.filter(url => url !== "")
      }
    }
    try {
      const res = await axios[method](url, productData);
      console.log(res.data);
      getProducts();
      closeProductModal();
    } catch (error) {
      console.log(error.response);
    }
  }
  const uploadImage = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const formData = new FormData();
      formData.append('file-to-upload', file);
      const res = await axios.post(`${API_BASE}/api/${API_PATH}/admin/upload`, formData);
      setTempProduct((prev) => ({ ...prev, imageUrl: res.data.imageUrl }));
    } catch (error) {
      console.log(error.response);
    }
  }
  return (
    <>
      <div className="modal fade" id="productModal" tabIndex="-1" aria-labelledby="productModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-xl">
          <div className="modal-content border-0">
            <div className={`modal-header bg-${modalType === "delete" ? "danger" : "primary"} text-white`}>
              <h5 id="productModalLabel" className="modal-title">
                <span>{modalType === "delete" ? "刪除" : modalType === "edit" ? "編輯" : "新增"}產品</span>
              </h5>
              <button
                type="button"
                className="btn-close btn-close-white"
                data-bs-dismiss="modal"
                aria-label="Close"
                onClick={() => { closeProductModal() }}
              ></button>
            </div>
            <div className="modal-body">
              {
                modalType === "delete" ? (
                  <p className="fs-4">
                    確定要刪除
                    <span className="text-danger">{tempProduct.title}</span>嗎？
                  </p>
                ) : (
                  <div className="row">
                    <div className="col-sm-4">
                      <div className="mb-2">
                        <div className="mb-3">
                          <label htmlFor="fileUpload">上傳圖片</label>
                          <input className="form-control" type="file" name="fileUpload" id="fileUpload" accept=".jpg,.jpeg,.png"
                            onChange={(e) => uploadImage(e)} />
                        </div>
                        <div className="mb-3">
                          <label htmlFor="imageUrl" className="form-label">
                            輸入圖片網址
                          </label>
                          <input
                            type="text"
                            id="imageUrl"
                            name="imageUrl"
                            className="form-control"
                            placeholder="請輸入圖片連結"
                            value={tempProduct.imageUrl}
                            onChange={(e) => handleModalChange(e)}
                          />
                        </div>
                        {
                          tempProduct.imageUrl && (
                            <img className="img-fluid" src={tempProduct.imageUrl} alt="主圖" />
                          )
                        }
                      </div>
                      <div>
                        {
                          tempProduct.imagesUrl.map((url, index) => (
                            <div key={index}>
                              <label htmlFor="imageUrl" className="form-label">
                                輸入圖片網址
                              </label>
                              <input
                                type="text"
                                className="form-control"
                                placeholder={`圖片網址${index + 1}`}
                                value={url}
                                onChange={(e) => handleModalImageChange(index, e.target.value)}
                              />
                              {
                                url && (
                                  <img
                                    className="img-fluid"
                                    src={url}
                                    alt={`副圖${index + 1}`}
                                  />
                                )
                              }
                            </div>
                          )
                          )
                        }
                        {
                          tempProduct.imagesUrl.length < 5 && tempProduct.imagesUrl[tempProduct.imagesUrl.length - 1] !== "" && (
                            <button className="btn btn-outline-primary btn-sm d-block w-100" onClick={() => { handleAddImage() }}>
                              新增圖片
                            </button>
                          )
                        }
                      </div>
                      <div>
                        {
                          tempProduct.imagesUrl.length >= 1 && (
                            <button className="btn btn-outline-danger btn-sm d-block w-100" onClick={() => { handleRemoveImage() }}>
                              刪除圖片
                            </button>
                          )
                        }
                      </div>
                    </div>
                    <div className="col-sm-8">
                      <div className="mb-3">
                        <label htmlFor="title" className="form-label">標題</label>
                        <input
                          name="title"
                          id="title"
                          type="text"
                          className="form-control"
                          placeholder="請輸入標題"
                          onChange={(e) => handleModalChange(e)}
                          value={tempProduct.title}
                        />
                      </div>

                      <div className="row">
                        <div className="mb-3 col-md-6">
                          <label htmlFor="category" className="form-label">分類</label>
                          <input
                            name="category"
                            id="category"
                            type="text"
                            className="form-control"
                            placeholder="請輸入分類"
                            onChange={(e) => handleModalChange(e)}
                            value={tempProduct.category}
                          />
                        </div>
                        <div className="mb-3 col-md-6">
                          <label htmlFor="unit" className="form-label">單位</label>
                          <input
                            name="unit"
                            id="unit"
                            type="text"
                            className="form-control"
                            placeholder="請輸入單位"
                            onChange={(e) => handleModalChange(e)}
                            value={tempProduct.unit}
                          />
                        </div>
                      </div>

                      <div className="row">
                        <div className="mb-3 col-md-6">
                          <label htmlFor="origin_price" className="form-label">原價</label>
                          <input
                            name="origin_price"
                            id="origin_price"
                            type="number"
                            min="0"
                            className="form-control"
                            placeholder="請輸入原價"
                            onChange={(e) => handleModalChange(e)}
                            value={tempProduct.origin_price}
                          />
                        </div>
                        <div className="mb-3 col-md-6">
                          <label htmlFor="price" className="form-label">售價</label>
                          <input
                            name="price"
                            id="price"
                            type="number"
                            min="0"
                            className="form-control"
                            placeholder="請輸入售價"
                            onChange={(e) => handleModalChange(e)}
                            value={tempProduct.price}
                          />
                        </div>
                      </div>
                      <hr />

                      <div className="mb-3">
                        <label htmlFor="description" className="form-label">產品描述</label>
                        <textarea
                          name="description"
                          id="description"
                          className="form-control"
                          placeholder="請輸入產品描述"
                          onChange={(e) => handleModalChange(e)}
                          value={tempProduct.description}
                        ></textarea>
                      </div>
                      <div className="mb-3">
                        <label htmlFor="content" className="form-label">說明內容</label>
                        <textarea
                          name="content"
                          id="content"
                          className="form-control"
                          placeholder="請輸入說明內容"
                          onChange={(e) => handleModalChange(e)}
                          value={tempProduct.content}
                        ></textarea>
                      </div>
                      <div className="mb-3">
                        <div className="form-check">
                          <input
                            name="is_enabled"
                            id="is_enabled"
                            className="form-check-input"
                            type="checkbox"
                            onChange={(e) => handleModalChange(e)}
                            checked={tempProduct.is_enabled}
                          />
                          <label className="form-check-label" htmlFor="is_enabled">
                            是否啟用
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>)
              }

            </div>
            <div className="modal-footer">
              {
                modalType === "delete" ? (
                  <button
                    type="button"
                    className="btn btn-danger"
                    onClick={() => { deleteProduct(tempProduct.id) }}
                  >
                    刪除
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => { updateProduct(tempProduct.id) }}
                    >
                      確認
                    </button>
                  </>
                )
              }
            </div>
          </div>
        </div>
      </div>
    </>
  )
};

export default ProductModal;