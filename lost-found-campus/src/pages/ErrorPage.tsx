import { Link, useLocation } from 'react-router-dom';
import './ErrorPage.css';

export default function ErrorPage() {
  const location = useLocation();
  return (
    <div className="error-page">
      <div className="error-content">
        <span className="error-code">404</span>
        <h1>접속할 수 없는 URL입니다.</h1>
        <p className="error-path">{location.pathname}</p>
        <p>요청하신 페이지를 찾을 수 없습니다.</p>
        <Link to="/" className="error-home-link">홈으로 이동</Link>
      </div>
    </div>
  );
}
