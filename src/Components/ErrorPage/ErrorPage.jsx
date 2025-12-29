import { Link } from "react-router"

import './ErrorPage.css'

export const ErrorPage = () => {
  return (
    <div className="errorPage">
          <img src="/image/404_error.png" alt="404 error" />
          <Link to={'/'} className="btn btn-primary text">Вернуться на главную</Link>
    </div>
  )
}