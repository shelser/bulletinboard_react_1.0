import { Card } from "../Components/Card/Card";
import { Header } from "../Components/Header/Header";
import { Services } from "../Components/Services/Services";
import { cardArray, services } from '../constants';

export const Home = () => {
  return (
    <>
      <Header />
      <main>
        <section className="search">
          <div className="container">
            <div className="search-box">
              <input type="text" />
              <button className="btn btn-primary search-btn">
                <img
                  src="/image/search_icon.svg"
                  alt="search-icon"
                  className="search-btn__icon"
                />
                <span className="search-btn__text">Найти</span>
              </button>
            </div>
          </div>
        </section>
        <section className="content">
          <div className="container">
            <div className="content-box">
              <div className="content-main">
                <h2 className="content-main__title">Рекомендации для вас</h2>

                <div className="content-main__list">
                  {
                    cardArray.map((card, idx) => (
                      <Card 
                        key={card.id}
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
      </main>
    </>
  );
};
