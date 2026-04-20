import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import "./index.less";

const QuillComponent: React.FC<{
  value: string;
  readOnly?: boolean;
}> = ({ value, readOnly = false }) => {
  // 处理纯文本换行符，转换为 HTML 格式
  const formatContent = (content: string) => {
    if (!content) return "";
    // 如果内容不包含 HTML 标签，则将换行符转换为 <br>
    if (!content.includes("<") && !content.includes(">")) {
      return content.replace(/\r?\n/g, "<br>");
    }
    return content;
  };
  // 优化后的工具栏配置
  const modules = {
    toolbar: readOnly
      ? false // 只读时不渲染toolbar
      : {
          container: [
            ["bold", "italic", "underline", "strike"],
            ["blockquote", "code-block"],
            ["link", "image"],
            [{ list: "ordered" }, { list: "bullet" }, { list: "check" }],
            [{ indent: "-1" }, { indent: "+1" }],
            [{ header: [1, 2, 3, 4, 5, 6, false] }],
            [{ color: [] }, { background: [] }],
            [{ font: [] }],
            [{ align: [] }],
            ["clean"],
          ],
        },
  };

  return (
    <div className="quill-wrapper">
      <ReactQuill
        theme="snow"
        value={formatContent(value)}
        modules={modules}
        readOnly={readOnly}
        onChange={() => {}}
      />
    </div>
  );
};

export default QuillComponent;
