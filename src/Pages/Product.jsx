import { useParams } from "react-router";
import { useOutletContext } from "react-router";
import { Services } from "../Components/Services/Services";
import { services } from '../constants';



export const Product = () => {
  const {products} = useOutletContext();
  const { id } = useParams();
  const findProduct = products.find((card) => card.id === +id)
  return (
    <section className="content">
    <div className="container">
      {findProduct ?
                  <div className="content-box">
                  <div className="content-product">
                    <div className="content-product__left">
                      <h2 className="content-product__title">{findProduct.title}</h2>
                      <img src={findProduct.img} alt="" className="content-product__image" />
                      <p className="content-product__text">{findProduct.description}</p>
                    </div>
                    <div className="content-product__right">
                      <h2 className="content-product__price">{findProduct.price}</h2>
                      <button className="btn btn-primary btn-large">Показать телефон</button>
                    </div>
        
                  </div>
                  <div className="content-side">
                    <h3 className="content-side__title">Сервисы и услуги</h3>
                    <div className="content-side__box">
                      <div className="content-side__list">
                      {
                      services.map((service) => (
                        <Services 
                          key={service.id}
                          img={service.img}
                          title={service.title}
                          description={service.description}
                        />
                      ))
                    }
                      </div>
        
                      
        
                      <div className="content-side__footer">
                        <p className="content-side__footer--item">
                          © ООО «Абито», 2011–2021
                        </p>
                        <a href="#!" className="content-side__footer--item">
                          Полaитика конфиденциальности
                        </a>
                        <a href="#!" className="content-side__footer--item">
                          Обработка данных
                        </a>
                      </div>
                    </div>  
                  </div>
                </div>
          : 
          <h2>Такого товара не существует</h2>}

    </div>
  </section>
 
  )
}