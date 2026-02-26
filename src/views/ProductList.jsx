import Pagination from "../components/Pagination";
function ProductList({
  products,
  openProductModal,
  INITIAL_TEMPLATE_DATA,
  pagination,
  getProducts
}) {
  return (
    <>
      <div className="container">
        <h1>產品列表</h1>
        <div className="text-end mt-4">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => openProductModal("create", INITIAL_TEMPLATE_DATA)}>
            建立新的產品
          </button>
        </div>
        <table className="table">
          <thead>
            <tr>
              <th scope="col">分類</th>
              <th scope="col">產品名稱</th>
              <th scope="col">原價</th>
              <th scope="col">售價</th>
              <th scope="col">是否啟用</th>
              <th scope="col">編輯</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => {
              return (
                <tr key={product.id}>
                  <td scope="row">{product.category}</td>
                  <td scope="row">{product.title}</td>
                  <td>{product.origin_price}</td>
                  <td>{product.price}</td>
                  <td className={product.is_enabled && 'text-success'}>{product.is_enabled ? "啟用" : "不啟用"}</td>
                  <td>
                    <div className="btn-group" role="group" aria-label="Basic example">
                      <button type="button" className="btn btn-outline-primary btn-sm" onClick={() => openProductModal("edit", product)}>編輯</button>
                      <button type="button" className="btn btn-outline-danger btn-sm" onClick={() => openProductModal("delete", product)}>刪除</button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <Pagination
          pagination={pagination}
          onChangePage={getProducts}
        />
      </div>
    </>
  )
}
export default ProductList;