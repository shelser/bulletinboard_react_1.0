import { useOutletContext } from "react-router";
import { Card } from "../Components/Card/Card";
import { Services } from "../Components/Services/Services";
import { services } from '../constants';

export const Home = () => {

  const {products} = useOutletContext();
  

  return (
    <section className="content">
          <div className="container">
            <div className="content-box">
              <div className="content-main">
                <h2 className="content-main__title">Рекомендации для вас</h2>

                <div className="content-main__list">
                  {
                    products.map((card, idx) => (
                      <Card 
                        key={card.id}
                        id={card.id}
                        title={card.title}
                        price={card.price}
                        address={card.address}
                        date={card.date}
                        img={card.img}
                      />
                    ))
                  }
                  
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
          </div>
        </section>
  );
};
