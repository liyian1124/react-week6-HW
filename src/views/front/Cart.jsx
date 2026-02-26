import { useState, useEffect } from "react";
import axios from "axios";
import { currency } from "../../utils/filter";

const API_BASE = import.meta.env.VITE_API_BASE
const API_PATH = import.meta.env.VITE_API_PATH

function Cart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const getCart = async () => {
      try {
        const response = await axios.get(`${API_BASE}/api/${API_PATH}/cart`);
        console.log(response.data.data);
        setCart(response.data.data);
      } catch (error) {
        console.log(error.response);
      }
    }
    getCart();
  }, []);

  // 更新商品數量
  const updateCart = async (cartId, productId, qty = 1) => {
    try {
      const data = {
        product_id: productId,
        qty
      }
      const response = await axios.put(`${API_BASE}/api/${API_PATH}/cart/${cartId}`,{ data });
      console.log(response.data);

      // 重新獲取購物車資料
      const updatedCart = await axios.get(`${API_BASE}/api/${API_PATH}/cart`);
      setCart(updatedCart.data.data);
    } catch (error) {
      console.log(error.response);
    }
    
  };
    // 刪除單一商品
  const delCart = async (cartId) => {
    try {
      const response = await axios.delete(`${API_BASE}/api/${API_PATH}/cart/${cartId}`);
      console.log(response.data);

      // 重新獲取購物車資料
      const updatedCart = await axios.get(`${API_BASE}/api/${API_PATH}/cart`);
      setCart(updatedCart.data.data);
    } catch (error) {
      console.log(error.response);
    }
    
  };
      // 刪除全部商品
  const delAllCart = async () => {
    try {
      const response = await axios.delete(`${API_BASE}/api/${API_PATH}/carts`);
      console.log(response.data);

      // 重新獲取購物車資料
      const updatedCart = await axios.get(`${API_BASE}/api/${API_PATH}/cart`);
      setCart(updatedCart.data.data);
    } catch (error) {
      console.log(error.response);
    }
    
  };

  return (
    <div className="container">
      <h2>購物車列表</h2>
      <div className="text-end mt-4">
        <button type="button" className="btn btn-outline-danger" onClick={() => delAllCart()}>
          清空購物車
        </button>
      </div>
      <table className="table">
        <thead>
          <tr>
            <th scope="col"></th>
            <th scope="col">品名</th>
            <th scope="col">數量/單位</th>
            <th scope="col">小計</th>
          </tr>
        </thead>
        <tbody>
          {
            cart?.carts?.map(item => {
              return (
                <tr key={item.id}>
                  <td>
                    <button type="button" className="btn btn-outline-danger btn-sm" onClick={() => delCart(item.id)}>
                      刪除
                    </button>
                  </td>
                  <th scope="row">{item.product.title}</th>
                  <td>
                    <div className="input-group input-group-sm mb-3">
                      <input type="number" className="form-control" aria-label="Sizing example input" aria-describedby="inputGroup-sizing-sm" defaultValue={item.qty} onChange={(e) => updateCart(item.id, item.product_id, Number(e.target.value))} />
                      <span className="input-group-text" id="inputGroup-sizing-sm">{item.product.unit}</span>
                    </div>
                  </td>
                  <td className="text-end">{currency(item.final_total)}</td>
                </tr>
              )
            })
          }
        </tbody>
        <tfoot>
          <tr>
            <td className="text-end" colSpan="3">
              總計
            </td>
            <td className="text-end">{currency(cart?.final_total || 0)}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  )
};
export default Cart;