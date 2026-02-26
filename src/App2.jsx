import { useEffect, useRef, useState } from 'react'
import * as bootstrap from 'bootstrap'
import axios from 'axios'
import "./assets/style.css"
const API_BASE = import.meta.env.VITE_API_BASE
const API_PATH = import.meta.env.VITE_API_PATH
import ProductModal from './components/ProductModal'
import Login from './views/Login'
import ProductList from './views/ProductList'
const INITIAL_TEMPLATE_DATA = {
  id: "",
  title: "",
  category: "",
  origin_price: "",
  price: "",
  unit: "",
  description: "",
  content: "",
  is_enabled: false,
  imageUrl: "",
  imagesUrl: [],
};

function App() {
  const [isAuth, setIsAuth] = useState(false)
  const [products, setProducts] = useState([]);
  const [templateProduct, setTemplateProduct] = useState(INITIAL_TEMPLATE_DATA);
  const [modalType, setModalType] = useState(''); // 'create', 'edit', 'delete'
  const [pagination, setPagination] = useState({});
  const productModalRef = useRef(null);

  const getProducts = async (page = 1) => {
    try {
      const res = await axios.get(`${API_BASE}/api/${API_PATH}/admin/products?page=${page}`);
      console.log(res);
      setProducts(res.data.products);
      setPagination(res.data.pagination);
    } catch (error) {
      console.log(error.response);
    }
  }
  const openProductModal = (type, product) => {
    // console.log(product)
    setModalType(type);
    setTemplateProduct((INITIAL_TEMPLATE_DATA) => ({ ...INITIAL_TEMPLATE_DATA, ...product }));
    productModalRef.current.show();
  };
  const closeProductModal = () => {
    productModalRef.current.hide();
  };
  useEffect(() => {
    const token = document.cookie
      .split("; ")
      .find((row) => row.startsWith("hexToken="))
      ?.split("=")[1];
    // const token = document.cookie.replace(
    //   /(?:(?:^|.*;\s*)token\s*=\s*([^;]*).*$)|^.*$/,
    //   "$1"
    // );
    if (token) {
      axios.defaults.headers.common['Authorization'] = token;
    }
    productModalRef.current = new bootstrap.Modal('#productModal', {
      keyboard: false
    });
    // Modal 關閉時移除焦點
    document
      .querySelector("#productModal")
      .addEventListener("hide.bs.modal", () => {
        if (document.activeElement instanceof HTMLElement) {
          document.activeElement.blur();
        }
      });

    const checkLogin = async () => {
      try {
        const res = await axios.post(`${API_BASE}/api/user/check`,);
        console.log(res);
        setIsAuth(true);
        getProducts();
      } catch (error) {
        console.log(error.response);
      }
    }
    checkLogin();
  }, []);
  return (
    <>
      {
        !isAuth ? (
          <Login getProducts={getProducts} setIsAuth={setIsAuth} />
        ) : (
          <ProductList
            products={products}
            openProductModal={openProductModal}
            INITIAL_TEMPLATE_DATA={INITIAL_TEMPLATE_DATA}
            pagination={pagination}
            getProducts={getProducts}
          />
        )
      }
      <ProductModal
        templateProduct={templateProduct}
        modalType={modalType}
        getProducts={getProducts}
        closeProductModal={closeProductModal}
      />
    </>
  )
}

export default App
