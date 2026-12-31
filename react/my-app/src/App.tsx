import "./App.css";
import Footer from "./footer";
import Header from "./Header";

function App(){
  
  let name = "Janaki";
  let marks = 23;

  return(
    <>
      <Header compName={name} lastName="Kumar" />  
        <div className="hero"></div>
        <img src="https://imgs.search.brave.com/qsU40Ys1PXr4l-GB-q5xVmyEWOLyniIXbEkyNRvlk6c/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90aHVt/Yi53aWtpbWVkaWEu/b3JnL3dpa2lwZWRp/YS9lbi90aHVtYi9i/L2JkL0RvcmFlbW9u/X2NoYXJhY3Rlci5w/bmcvMjUwcHgtRG9y/YWVtb25fY2hhcmFj/dGVyLnBuZz91dG1f/c291cmNlPWVuLndp/a2lwZWRpYS5vcmcm/dXRtX2NhbXBhaWdu/PXBhcnNlciZ1dG1f/Y29udGVudD10aHVt/Ym5haWw" alt="" />
        <div className="asdf">{name}</div>
        <div className="asdf">{marks + 3}</div>
        <form action="">
          <label htmlFor="name">Name</label>
          <input type="text" id="name" />
        </form>
        <Footer madeBy={name} lasName="asdf" />

    </>
  )
}

export default App;