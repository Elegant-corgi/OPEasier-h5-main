import { useNavigate } from "react-router-dom";
import "./index.less";

const NoPermisssion: React.FC = () => {
  const navigate = useNavigate();
  return (
    <main className="main-content">
      {/* <!-- 权限图标 --> */}
      <div className="permission-icon">
        <div className="icon-bg" />
        <div className="icon-content">
          <div className="lock-icon">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="white">
              <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" />
            </svg>
          </div>
        </div>
      </div>

      <h2 className="permission-title">暂无访问权限</h2>
      <p className="permission-subtitle">请联系管理员授权后才能查看</p>
      <div className="action-buttons">
        <button
          className="secondary-btn touch-feedback"
          onClick={() => {
            navigate("/home");
          }}
        >
          首页
        </button>
      </div>
    </main>
  );
};
export default NoPermisssion;
