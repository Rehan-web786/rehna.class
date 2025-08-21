import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "@fortawesome/fontawesome-free/css/all.min.css";

export default function App() {
  return (
    <>
      <header className="container-fluid  shadow-lg sticky-top bg-white  z-3">
        <nav className="navbar navbar-expand-lg px-4 position-relative">
          <a className="navbar-brand" href="#">
            <img
              src="	https://smartcitymohaliplots.realtynivesh.com/Logo.svg"
              alt="Smart City"
              width="80"
            />
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span class="navbar-toggler-icon"></span>
          </button>

          <div
            className="collapse navbar-collapse justify-content-end gap-5"
            id="navbarNav"
          >
            <ul className="navbar-nav gap-3">
              <li className="nav-item">
                <a className="nav-link" href="#overview">
                  Overview
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#project">
                  Project Highlights
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">
                  Site Plan
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">
                  Location
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#price">
                  Price List
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">
                  Gallery
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">
                  Contact Us
                </a>
              </li>
            </ul>
            <div className="d-none d-lg-flex  gap-2">
              <button
                className="btn btn-success"
                data-bs-toggle="modal"
                data-bs-target="#bookOnline"
              >
                Book Online
              </button>
              <a
                href="tel:9896216660"
                className="btn btn-outline-warning  fw-bold"
              >
                Call us at: 9896216660
              </a>
            </div>
          </div>
        </nav>
      </header>

      <div className="modal fade" id="bookOnline">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title fs-5">Equiry Now</h1>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body">
              <form action="" className="p-3">
                <p className="text-center">
                  Feel free to contact us if you need any assistance, any help
                  or another question.
                </p>
                <div className="mb-3">
                  <input type="text" class="form-control" placeholder="Name" />
                </div>
                <div className="mb-3">
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Email"
                  />
                </div>
                <div className="input-group mb-3">
                  <div className="input-group">
                    <span className="input-group-text">+91</span>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Phone Number"
                    />
                  </div>
                </div>
                <div className="mb-3">
                  <textarea
                    className="form-control"
                    placeholder="Message"
                    rows="3"
                  ></textarea>
                </div>
                <div className="mt-3">
                  <button type="submit" className="btn btn-success">
                    Send
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      <div class="carousel slide" data-bs-ride="carousel" id="slider1">
        <div class="carousel-indicators">
          <button
            type="button"
            data-bs-target="#slider1"
            data-bs-slide-to="0"
            class="active"
            aria-current="true"
            aria-label="Slide 1"
          ></button>
          <button
            type="button"
            data-bs-target="#slider1"
            data-bs-slide-to="1"
            aria-label="Slide 2"
          ></button>
          <button
            type="button"
            data-bs-target="#slider1"
            data-bs-slide-to="2"
            aria-label="Slide 3"
          ></button>
        </div>
        <div class="carousel-inner">
          <div class="carousel-item active">
            <img
              src="https://smartcitymohaliplots.realtynivesh.com/img/banner2.jpg"
              alt=""
              class="img-fluid w-100"
            />
          </div>
          <div class="carousel-item">
            <img
              src="https://smartcitymohaliplots.realtynivesh.com/img/banner3.jpg"
              alt=""
              class="img-fluid w-100"
            />
          </div>
          <div class="carousel-item">
            <img
              src="https://smartcitymohaliplots.realtynivesh.com/img/banner4.jpg"
              alt=""
              class="img-fluid w-100"
            />
          </div>
        </div>
        <button
          class="carousel-control-prev"
          type="button"
          data-bs-target="#slider1"
          data-bs-slide="prev"
        >
          <span class="carousel-control-prev-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Previous</span>
        </button>
        <button
          class="carousel-control-next"
          type="button"
          data-bs-target="#slider1"
          data-bs-slide="next"
        >
          <span class="carousel-control-next-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Next</span>
        </button>
      </div>

      <section className="container-fluid book-visit">
        <div className="container py-5">
          <h4>Are you interested in FREE Site Visit</h4>
          <form action="" className="bannerForm row g-3 justify-content-center">
            <div class="col-12 col-sm-10 col-md-6 col-lg-3">
              <input
                type="text"
                className="form-control"
                placeholder="Name"
                required
              />
            </div>
            <div class="col-12 col-sm-10 col-md-6 col-lg-3">
              <input
                type="email"
                className="form-control"
                placeholder="Email"
                required
              />
            </div>
            <div class="col-12 col-sm-10 col-md-6 col-lg-3">
              <input
                type="text"
                className="form-control"
                placeholder="Phone Number"
                required
              />
            </div>
            <div className="col-12 col-sm-10 col-md-6 col-lg-3">
              <button type="submit" className="btn btn-success">
                BOOK A FREE VISIT SITE
              </button>
            </div>
          </form>
        </div>
      </section>

      <section className="container-fluid py-5 bg-light">
        <div className="container">
          <div className="row text-center mb-4">
            <div className="col-12">
              <h2>WHY SMART CITY</h2>
              <p>
                Your Dream Home Awaits you to Own Exquisite Site in the Smart
                City.
              </p>
            </div>
          </div>

          <div
            id="carouselExampleSlideOnly"
            className="carousel slide"
            data-bs-ride="carousel"
            data-bs-interval="2000"
          >
            <button
              className="carousel-control-prev"
              type="button"
              data-bs-target="#carouselExampleSlideOnly"
              data-bs-slide="prev"
            >
              <span className="carousel-control-prev-icon"></span>
            </button>
            <button
              className="carousel-control-next"
              type="button"
              data-bs-target="#carouselExampleSlideOnly"
              data-bs-slide="next"
            >
              <span className="carousel-control-next-icon"></span>
            </button>

            <div className="carousel-inner text-center">
              <div className="carousel-item active">
                <div className="row g-3 justify-content-center">
                  <div className=" col-12 col-lg-4 col-sm-6">
                    <img
                      src="https://smartcitymohaliplots.realtynivesh.com/why/1.png"
                      className="d-block w-100"
                      alt="1"
                    />
                  </div>
                  <div className="col-12 col-sm-6 col-md-4">
                    <img
                      src="https://smartcitymohaliplots.realtynivesh.com/why/2.png"
                      className="d-block w-100"
                      alt="2"
                    />
                  </div>
                  <div className="col-12 col-sm-6 col-md-4">
                    <img
                      src="https://smartcitymohaliplots.realtynivesh.com/why/3.png"
                      className="d-block w-100"
                      alt="3"
                    />
                  </div>
                </div>
              </div>

              <div className="carousel-item">
                <div className="row g-3 justify-content-center">
                  <div className="col-12 col-sm-6 col-md-4">
                    <img
                      src="https://smartcitymohaliplots.realtynivesh.com/why/4.png"
                      className="d-block w-100"
                      alt="1"
                    />
                  </div>
                  <div className="col-12 col-sm-6 col-md-4">
                    <img
                      src="https://smartcitymohaliplots.realtynivesh.com/why/5.png"
                      className="d-block w-100"
                      alt="2"
                    />
                  </div>
                  <div className="col-12 col-sm-6 col-md-4">
                    <img
                      src="https://smartcitymohaliplots.realtynivesh.com/why/6.png"
                      className="d-block w-100"
                      alt="3"
                    />
                  </div>
                </div>
              </div>

              <div className="carousel-item">
                <div className="row g-3 justify-content-center">
                  <div className="col-12 col-sm-6 col-md-4">
                    <img
                      src="https://smartcitymohaliplots.realtynivesh.com/why/7.png"
                      className="d-block w-100"
                      alt="1"
                    />
                  </div>
                  <div className="col-12 col-sm-6 col-md-4">
                    <img
                      src="https://smartcitymohaliplots.realtynivesh.com/why/8.png"
                      className="d-block w-100"
                      alt="2"
                    />
                  </div>
                  <div className="col-12 col-sm-6 col-md-4">
                    <img
                      src="https://smartcitymohaliplots.realtynivesh.com/why/9.png"
                      className="d-block w-100"
                      alt="3"
                    />
                  </div>
                </div>
              </div>

              <div className="carousel-item">
                <div className="row g-3 justify-content-center">
                  <div className="col-12 col-sm-6 col-md-4">
                    <img
                      src="https://smartcitymohaliplots.realtynivesh.com/why/10.png"
                      className="d-block w-100"
                      alt="1"
                    />
                  </div>
                  <div className="col-12 col-sm-6 col-md-4">
                    <img
                      src="https://smartcitymohaliplots.realtynivesh.com/why/11.png"
                      className="d-block w-100"
                      alt="2"
                    />
                  </div>
                  <div className="col-12 col-sm-6 col-md-4">
                    <img
                      src="https://smartcitymohaliplots.realtynivesh.com/why/12.png"
                      className="d-block w-100"
                      alt="3"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-fluid overview1" id="overview">
        <div className="container py-5">
          <div className="row align-items-center">
            <div className="col-lg-6 col-12 mb-4 mb-lg-0 px-lg-5">
              <img
                src="https://smartcitymohaliplots.realtynivesh.com/img/1.jpeg"
                alt=""
                className="img-fluid w-100"
              />
            </div>
            <div className="col-lg-6 col-12 px-lg-0 px-3">
              <h2 style={{ color: "#306598" }}>Project Overview</h2>
              <p className="mt-4 ">
                Smart City Mohali is a 22-acre fully integrated plotted
                development project in Banur- Landran Road Mohali, that includes
                446 Residential plots Near Aero City & IT City Mohali with
                exceptional amenities and intelligent landscaping. The project
                provides excellent family living options as well as first-rate
                recreational facilities and amenities to make your life easier.
                This property has something for everyone, from the clubhouse to
                the indoor game area, children's playground, yoga & meditation
                hall, party hall, business center, and cafeteria.
              </p>
              <p>
                Smart City Mohali is a 100% clear title project and a
                bank-approved plot with a full campus compounded wall, an
                underground EB line, grand elevation architecture, and more.
                Smart City Mohali will be an ideal place to live with your
                family as well as work and play.
              </p>
              <ul className="py-2  px-0 list-unstyled">
                <li className="py-2 ">
                  <i class="fa-solid fa-check"></i> Plot Size - 80/100/110/137
                  Sq.Yards
                </li>
                <li className="py-2">
                  <i class="fa-solid fa-check"></i> Price Starts From - ₹ 25.60
                  Lakhs
                </li>
                <li className="py-2">
                  <i class="fa-solid fa-check"></i> RERA Approved
                </li>
                <li className="py-2">
                  <i class="fa-solid fa-check"></i> Possession - Immediate
                </li>
              </ul>
              <button
                className="btn btn-success py-2 mt-3"
                style={{ width: "200px", borderRadius: "0" }}
              >
                Book Now
              </button>
            </div>
          </div>
        </div>
      </section>

      <section
        className="container-fluid "
        style={{ background: "#f3f3f3" }}
        id="project"
      >
        <div className="container plot">
          <div className="row text-center mb-4 px-5">
            <div className="col-12">
              <h2 className="fw-bold">MORE THAN JUST A PLOT</h2>
              <p className="mt-3">
                Everything one can find in terms of comfort and convenience is
                what you can expect at this prestigious project. To achieve
                this, Smart City Mohali,Near Aerocity Mohali Plots an array of
                unparalleled facilities that ooze out comfort and conveniences
                that smack luxury to give life a new direction to effortless
                living
              </p>
            </div>
          </div>

          <div className="row align-items-center">
            <div className="col-md-4 ">
              <div className=" d-flex align-items-center gap-3 mt-4">
                <img
                  src="https://smartcitymohaliplots.realtynivesh.com/icon/aments2.png"
                  alt=""
                />
                <h5>
                  24<i class="fa-solid fa-xmark"></i>7 SECURITY
                </h5>
              </div>
              <div className=" d-flex align-items-center gap-3 mt-4">
                <img
                  src="https://smartcitymohaliplots.realtynivesh.com/icon/aments5.png"
                  alt=""
                />
                <h5>CLOSE EDUCATIONAL INSTITUTIONS</h5>
              </div>
              <div className=" d-flex align-items-center gap-3 mt-4">
                <img
                  src="	https://smartcitymohaliplots.realtynivesh.com/icon/aments7.png"
                  alt=""
                />
                <h5>Kids play area</h5>
              </div>
              <div className=" d-flex align-items-center gap-3 mt-4">
                <img
                  src="	https://smartcitymohaliplots.realtynivesh.com/icon/aments16.jpg"
                  alt=""
                />
                <h5>Near Aero City & IT City Mohali</h5>
              </div>
            </div>

            <div className="col-md-4 text-center">
              <img src="/Images/image.png" alt="plot" className="img-fluid" />
            </div>

            <div className="col-md-4 ">
              <div className="d-flex align-items-center gap-3 mt-4 justify-content-end">
                <h5>Part of 22 Acres Township</h5>
                <img
                  src="	https://smartcitymohaliplots.realtynivesh.com/icon/aments13.png"
                  alt=""
                />
              </div>
              <div className="d-flex align-items-center gap-3 mt-4 justify-content-end">
                <h5>400+ Residences</h5>
                <img
                  src="	https://smartcitymohaliplots.realtynivesh.com/icon/aments3.png"
                  alt=""
                />
              </div>
              <div className="d-flex align-items-center gap-3 mt-4 justify-content-end">
                <h5>Well-connected by Road & Rail</h5>
                <img
                  src="	https://smartcitymohaliplots.realtynivesh.com/icon/aments20.jpg"
                  alt=""
                />
              </div>
              <div className="d-flex align-items-center gap-3 mt-4 justify-content-end">
                <h5>Avenue Plantations</h5>
                <img
                  src="	https://smartcitymohaliplots.realtynivesh.com/icon/aments22.jpg"
                  alt=""
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="conatiner-fluid">
        <div className="container px-5">
          <div className="row mt-5">
            <div className="col-12 d-grid justify-content-center align-items-center">
              <img
                src="https://smartcitymohaliplots.realtynivesh.com/11.jpg"
                alt=""
                className="img-fluid stamp-image1"
              />
              <h4 className="fs-6 p-4">PBRERA-SAS81-PR0693</h4>
            </div>
          </div>
          <hr />

          <div className="row">
            <div className="col-12">
              <p>
                Bring your dream home to life at SmartCity, a project that has
                the best gated community plots in Mohali. Perfectly located,
                thoughtfully developed, and the best value for money property of
                sale near AeroCity Mohali, are the highlights of this stellar
                project.
              </p>
              <p>
                With a host of amenities like compound walls, street lighting,
                independent drinking water connections, and children’s park to
                name a few, SmartCity is the ideal space to build a home that
                nourishes your family and bring prosperity to your life.
              </p>
              <h6 className="fw-bold">
                Registry Ready Plots Rera No - PBRERA-SAS81-PR0693
              </h6>
            </div>
          </div>

          <div className="row mt-4 gap-5  text-center">
            <div
              className="col-md-3 shadow-lg p-3 d-flex flex-column justify-content-center align-items-center"
              style={{ height: "250px", width: "270px" }}
            >
              <img
                src="	https://smartcitymohaliplots.realtynivesh.com/plot.png"
                alt=""
                className="stamp-image img-fluid"
              />
              <h5>446</h5>
              <h5>PLOTS</h5>
            </div>
            <div
              className="col-md-3 shadow-lg p-3 d-flex flex-column justify-content-center align-items-center"
              style={{ height: "250px", width: "270px" }}
            >
              <img
                src="https://smartcitymohaliplots.realtynivesh.com/management.png"
                alt=""
                className="stamp-image"
              />
              <h5>22</h5>
              <h5>ACRES</h5>
            </div>
            <div
              className="col-md-3 shadow-lg p-3 d-flex flex-column justify-content-center align-items-center"
              style={{ height: "250px", width: "270px" }}
            >
              <img
                src="https://smartcitymohaliplots.realtynivesh.com/amenities.png"
                alt=""
                className="stamp-image"
              />
              <h5>20</h5>
              <h5>LIFESTYLE</h5>
              <h5>AMENITIES</h5>
            </div>
            <div
              className="col-md-3 shadow-lg p-3 d-flex flex-column justify-content-center align-items-center"
              style={{ height: "250px", width: "270px" }}
            >
              <img
                src="	https://smartcitymohaliplots.realtynivesh.com/rupee.png"
                alt=""
                className="stamp-image"
              />
              <h5>20</h5>
              <h5>Lakhs*</h5>
            </div>
          </div>

          <div className="row mt-5" id="price">
            <div className="col-12 text-center">
              <h1 style={{ color: "#306598" }}>PRICE LIST</h1>
            </div>
          </div>
          <hr />

          <div className="row" id="price">
            <div className="col-12 text-center">
              <h5 style={{ color: "#306598" }}>AVAIL LIMITED PERIOD OFFERS</h5>
            </div>

            <div className="col-12 table-responsive mt-4">
              <table className=" table table-bordered text-center align-middle">
                <thead>
                  <tr>
                    <th
                      colSpan="2"
                      style={{ color: "white", background: "#306598" }}
                    >
                      SMART CITY Plots Near Aero City Mohali– Landran-Banur Road
                      <br />
                      <small className="fw-normal">
                        Register To Unlock Special Offer Prices Now
                      </small>
                    </th>
                  </tr>
                  <tr>
                    <th style={{ color: "white", background: "#306598" }}>
                      Plot Size
                    </th>
                    <th style={{ color: "white", background: "#306598" }}>
                      Price
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ background: "#eaeaea" }}>80 Sq.Yards</td>
                    <td>
                      <button className="btn btn-dark">🔒 Unlock Price</button>
                    </td>
                  </tr>
                  <tr>
                    <td style={{ background: "#eaeaea" }}>100 Sq.Yards</td>
                    <td>
                      <button className="btn btn-dark"> 🔒 Unlock Price</button>
                    </td>
                  </tr>
                  <tr>
                    <td style={{ background: "#eaeaea" }}>110 Sq.Yards</td>
                    <td>
                      <button className="btn btn-dark">🔒 Unlock Price</button>
                    </td>
                  </tr>
                  <tr>
                    <td style={{ background: "#eaeaea" }}>137 Sq.Yards</td>
                    <td>
                      <button className="btn btn-dark">🔒 Unlock Price</button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="row mt-5">
            <div className="col-12 text-center">
              <img
                src="https://smartcitymohaliplots.realtynivesh.com/img/Site%20visit%20slide%202.jpg"
                alt=""
                className="img-fluid w-75"
              />
              <h2 className="py-4" style={{ color: "#306598" }}>
                HIGHLIGHTS OF SmartCity
              </h2>
            </div>
          </div>
        </div>
      </section>
      <hr className="mx-3" />

      <section className="container-fluid">
        <div className="container mt-5 text-center">
          <div className="row">
            <div className=" col-md-4">
              <img src="/Images/management.png" alt="" className="mb-2" />
              <p>Ready To Construct Plots Starting At 20 Lakhs*</p>
            </div>
            <div className="col-md-4">
              <img src="/Images/image1.png" alt="" className="mb-2" />
              <p>Premium Small Size Plots Nestled Amidst Abundant Greenery</p>
            </div>
            <div className="col-md-4">
              <img src="/Images/image2.png" alt="" className="mb-2" />
              <p>Multiple Landscaped Gardens & Walking Track</p>
            </div>
          </div>

          <div className="row">
            <div className="col-md-4">
              <img src="/Images/image3.png" alt="" />
              <p>446 Residential Plots Spanning Across 22 Acres</p>
            </div>
            <div className="col-md-4">
              <img src="/Images/image4.png" alt="" />
              <p>Just 5 Mins Drive From Infosys & IT City Mohali</p>
            </div>
            <div className="col-md-4">
              <img src="/Images/image1.png" alt="" />
              <p>10 Mins Drive From Chandigarh International Airport</p>
            </div>
          </div>

          <div className="row">
            <div className="col-md-4">
              <img src="/Images/image5.png" alt="" />
              <p>2 Km from Patiala Road Toll Booth</p>
            </div>
            <div className="col-md-4">
              <img src="Images/image6.png" alt="" />
              <p>5 Min From Amity University & Chitkara University</p>
            </div>
            <div className="col-md-4">
              <img src="/Images/image7.png" alt="" />
              <p>Excellent connectivity to Punjab/HP/Haryana Via PR-7</p>
            </div>
          </div>

          <div className="row">
            <div className="col-md-4">
              <img src="/Images/image8.png" alt="" />
              <p>Premium & Affordable Plots Near Aerocity Mohali</p>
            </div>
            <div className="col-md-4">
              <img src="/Images/image9.png" alt="" />
              <p>
                Major Upcoming Infrastructure Development Projects by Punjab
                Govt.
              </p>
            </div>
            <div className="col-md-4">
              <img src="/Images/image10.png" alt="" />
              <p>Ready To Register With Bank Loan Assistance</p>
            </div>
          </div>
          <button
            type="button"
            className="btn fs-3 fw-bold mt-5 w-25"
            style={{ background: "#daa412ff", marginBottom: "70px" }}
          >
            Book Site Vite
          </button>
        </div>
      </section>

      <section className="container-fluid">
        <div className="container">
          <div className="row text-center">
            <div className="col-12">
              <h2
                style={{
                  color: "#306598",
                  fontWeight: "bold",
                  marginBottom: "20px",
                }}
              >
                Experience The Location of SMART CITY Project
              </h2>
              <p className="mb-5">
                Checkout the videos to know more about the 22 Acres Plotted
                Development & Prime Location Advantages it has to offer.
              </p>
            </div>
          </div>

          <div className="row text-center">
            <div className="col-lg-6 col-md-12 col-12 mb-4">
              <div className="ratio ratio-16x9">
                <iframe
                  src="https://www.youtube.com/embed/nt_16YTQGZs?si=8N2HMeqjRHfoXmW_"
                  title="YouTube video player"
                  frameborder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerpolicy="strict-origin-when-cross-origin"
                  allowfullscreen
                ></iframe>
              </div>
            </div>
            <div className="col-lg-6 col-md-12 col-12 mb-4">
              <div className="ratio ratio-16x9">
                <iframe
                  src="https://www.youtube.com/embed/_ysF60THjzs?si=inbO6SL_L5w2Pgv2"
                  title="YouTube video player"
                  frameborder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerpolicy="strict-origin-when-cross-origin"
                  allowfullscreen
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-fluid">
        <div className="container">
          <div className="row">
            <div className="accordion" id="accordionExample">
              <div className="accordion-item">
                <h2 className="accordion-header">
                  <button
                    className="accordion-button collapsed d-flex gap-2 fw-bold"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapseOne"
                    aria-expanded="true"
                    aria-controls="collapseone"
                  >
                    <span className="icon-toggle"></span>
                    KEYS LOCATIONS
                  </button>
                </h2>
                <div
                  id="collapseOne"
                  className="accordion-collapse collapse show"
                  data-bs-parent="#accordionExample"
                >
                  <div className="accordion-body">
                    <p>Infosys Mohali</p>
                    <p>IT City Mohali</p>
                    <p>Aero City Mohali</p>
                    <p>Chandigarh Internatiol Airport</p>
                    <p>Amity University</p>
                    <p>Chitkara University</p>
                    <p>Plaksha University</p>
                    <p>CGC Landran</p>
                    <p>Manav Rachna International School</p>
                  </div>
                </div>
              </div>
              <div className="accordion-item">
                <h2 className="accordion-header">
                  <button
                    className="accordion-button collapsed d-flex fw-bold  gap-2"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapseTwo"
                  >
                    <span className="icon-toggle"></span>
                    SCHOOLS
                  </button>
                </h2>
                <div
                  id="collapseTwo"
                  className="accordion-collapse collapse"
                  data-bs-parent="#accordionExample"
                >
                  <div className="accordion-body">
                    <p>Sri Kumaran School</p>
                    <p>Delhi Public School</p>
                    <p>Jain International School</p>
                  </div>
                </div>
              </div>
              <div className="accordion-item">
                <h2 className="accordion-header">
                  <button
                    className="accordion-button collapsed d-flex fw-bold gap-2"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapseThree"
                  >
                    <span className="icon-toggle"></span>
                    HOSPITALS
                  </button>
                </h2>
                <div
                  id="collapseThree"
                  class="accordion-collapse collapse"
                  data-bs-parent="#accordionExample"
                >
                  <div class="accordion-body">
                    <p>Neelam Hospital</p>
                    <p>Fortis Hospital Mohali</p>
                    <p>Civil Hospital Banur</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-fluid">
        <div className="row">
          <div className="col-12">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.198961418063!2d77.06050517533521!3d28.62379847566967!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d04dacc326a23%3A0xa1d6f84d3985bdd3!2sBiit%20Classes%20BCA%2FMCA!5e0!3m2!1sen!2sin!4v1752741293219!5m2!1sen!2sin"
              style={{ border: 0, width: "100%", height: "450px" }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="BIIT Classes Map"
            ></iframe>
          </div>
        </div>
      </section>
    </>
  );
}
