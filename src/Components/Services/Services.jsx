import "./Services.css"

export const Services = ({ img, title, description}) => {
  return (
    <div className="content-side__list-item">
      <img
        src={img}
        alt={title}
        className="content-side__list-item--img"
      />
      <h5 className="content-side__list-item--title">{title}</h5>
      <p className="content-side__list-item--text">
        {description}
      </p>
    </div>
  );
};
