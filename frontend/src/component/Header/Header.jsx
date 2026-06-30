import { Link } from 'react-router-dom'
import logo from '../Assets/logo.png'
export default function Header() {

  return (
    <>
    <style>{`
        *{
          margin:0;
          padding:0;
          box-sizing:border-box;
          font-family:Arial, Helvetica, sans-serif;
        }

        header{
          background: linear-gradient(90deg,#0C0824,#1B1038);
          padding:18px 60px;
        }

        .navbar{
          display:flex;
          align-items:center;
          justify-content:space-between;
        }

        /* Logo */

        .logo{
          display:flex;
          align-items:center;
          gap:10px;
          color:white;
          font-size:18px;
          font-weight:600;
        }

        .logo img{
          width:40px;
          height:40px;
        }

        /* Navigation */

        .nav-links{
          list-style:none;
          display:flex;
          gap:40px;
        }

        .nav-links li a{
          text-decoration:none;
          color:white;
          font-size:15px;
          transition:0.3s;
        }
          .nav-links button{
          text-decoration:none;
          color:white;
          font-size:15px;
          transition:0.3s;
        }
          .nav-links button Link:hover{
          color:#ff4d4d;
        }

        .nav-links li a:hover{
          color:#ff4d4d;
        }

        /* Button */

        .quote-btn{
          background:#ff3b3b;
          color:white;
          padding:12px 24px;
          border-radius:6px;
          text-decoration:none;
          font-weight:600;
          transition:0.3s;
        }

        .quote-btn:hover{
          background:#ff1f1f;
        }

        @media(max-width:900px){
          .nav-links{
            display:none;
          }
        }
      `}</style>

      <header>
  <div className="navbar flex items-center justify-between px-4 py-3">

    {/* Logo */}
    <div className="logo flex items-center gap-2">
      <img src={logo} alt="logo" className="h-8" />
      <span className="font-semibold">CodeXConquer</span>
    </div>

    {/* Navigation */}
    <ul className="nav-links flex items-center gap-6">

      <li><a href="#">Home</a></li>

      <li><Link to="/about">About Us</Link></li>

      <li><a href="#">Blog ▾</a></li>

      
      <li className="relative group">

        <Link to="/Videoeditor">
          Pages ▾
        </Link>

      </li>

      <li><a href="#">Contact Us</a></li>

    </ul>

    {/* Button */}
    <a href="#" className="quote-btn hidden sm:block">
      REQUEST A QUOTE ◇
    </a>

  </div>
</header>
    </>
  )
}