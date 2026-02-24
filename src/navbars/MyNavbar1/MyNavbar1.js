import "./MyNavbar1.css";
// import "../../../public/chevron.svg";
// import "../../../public/close.svg";
// import "../../../public/menu.svg";

export default function MyNavbar1() {
  //   const toggleMenu = () => document.body.classNameList.toggle("open");

  return (
    <nav className="navbar">
      {/* <button
        onClick={() => {
          toggleMenu();
        }}
        className="burger"
      ></button> */}
      <button className="button home">Home</button>
      <div className="dropdowns">
        <div className="dropdown">
          <button className="button">
            Services
            <img src="chevron.svg" alt="" />
          </button>
          <div className="dropdownMenu">
            <button>UX/UI Design</button>
            <button>Web Applications</button>
            <button>SEO Advice</button>
          </div>
        </div>
        <div className="dropdown">
          <button className="button">
            Products
            <img src="chevron.svg" alt="" />
          </button>
          <div className="dropdownMenu">
            <button>Learn CSS Ebook</button>
            <button>Security Course</button>
            <button>MasterclassName Bundle</button>
          </div>
        </div>
        <div className="dropdown">
          <button className="button">
            Shop
            {/* <img src="chevron.svg" alt="" /> */}
          </button>
          {/* <div className="dropdownMenu">
            <button>Learn CSS Ebook</button>
            <button>Security Course</button>
            <button>MasterclassName Bundle</button>
          </div> */}
        </div>
        <div className="dropdown">
          <button className="button">
            Support
            {/* <img src="chevron.svg" alt="" /> */}
          </button>
          {/* <div className="dropdownMenu">
            <button>Live Chat</button>
            <button>Send Email</button>
            <button>Request Help</button>
          </div> */}
        </div>
        {/* <div className="dropdown">
          <button className="button">About</button>
        </div> */}
      </div>
    </nav>
  );
}
