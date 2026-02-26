import { Link, Outlet } from "react-router";

function FrontendLayout() {
  return (
    <>
      <header className="d-flex justify-content-center">
        <ul className="nav">
          <li className="nav-item">
            <Link className="nav-link" to="/">首頁</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/products">產品列表</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/cart">購物車</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/checkout">結帳</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/login">登入</Link>
          </li>
        </ul>
      </header>
      <main>
        <Outlet />
      </main>
      <footer>
        <p className="text-center">Copyright &copy; 2025 HexSchool</p>
      </footer>
    </>
  )
};
export default FrontendLayout;