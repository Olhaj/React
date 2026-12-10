import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

function NotFoundPage() {
  const navigate = useNavigate();

  useEffect(() => {
    setTimeout(() => {
      navigate("/");
    }, 5000);
  }, [navigate]);

  return (
    <div>
      <h1>404 Not Found Page</h1>
      {/* это первый вариан как вернуть домой пользователя */}
      {/* <p>
        This page does not exist. Please return to the <Link to="/">Home</Link> {""}
        page.
      </p> */}
      {/* это второй вариант */}
      {/* <p>This page does not exist. Please return to Home page.</p>
      <button onClick={() => navigate("/")}>Go to Home Page</button> */}
      {/* третий вариант автоматически бросит на главною страницу */}
      <p>
        This page does not exist. You will be redirected to the Home page in 5
        seconds.
      </p>
    </div>
  );
}

export default NotFoundPage;
