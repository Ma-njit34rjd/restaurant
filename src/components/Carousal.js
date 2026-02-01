import React from 'react';

export default function Carousal() {
  return (
    <div>
      <div
        id="carouselExampleFade"
        className="carousel slide carousel-fade"
        data-bs-ride="carousel"
        data-bs-interval="3000"
        style={{objectFit:"contain !important"}}
      >
        <div className="carousel-inner" id="carousal">
           

          <div className="carousel-item active">
            <img
              src="https://cdn.pixabay.com/photo/2024/05/18/10/13/cheese-burger-8770017_1280.png"
              className="d-block w-100"
              style={{ filter: "brightness(30%)", height: "500px", objectFit: "cover" }}
              alt="burger"
            />
            <div className="carousel-caption">
              <h2>Burger</h2>
            </div>
          </div>

          <div className="carousel-item">
            <img
              src="https://www.pixelstalk.net/wp-content/uploads/2016/08/Free-Food-Images-Download.jpg"
              className="d-block w-100"
              style={{ filter: "brightness(30%)", height: "500px", objectFit: "cover" }}
              alt="pizza"
            />
            <div className="carousel-caption">
              <h2>Pizza</h2>
            </div>
          </div>

          <div className="carousel-item">
            <img
              src="https://www.pixelstalk.net/wp-content/uploads/2016/08/Free-Food-Images-Download.jpg"
              className="d-block w-100"
              style={{ filter: "brightness(30%)", height: "500px", objectFit: "cover" }}
              alt="barbeque"
            />
            <div className="carousel-caption">
              <h2>Barbeque</h2>
            </div>
          </div>

        </div>

        {/* Previous */}
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExampleFade"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon"></span>
        </button>

        {/* Next */}
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExampleFade"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon"></span>
        </button>
 <form className="d-flex">
      <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
      <button className="btn btn-outline-success" type="submit">Search</button>
    </form>
      </div>
    </div>
  );
}
