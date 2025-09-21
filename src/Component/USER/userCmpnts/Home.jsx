import React from 'react';
import './HmeStyle.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCartShopping, faMagnifyingGlass, faLocationDot, faList } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';

import box1Image from './images/box1_image.jpg';
import box2Image from './images/box2_image.jpg';
import box3Image from './images/box3_image.jpg';
import box4Image from './images/box4_image.jpg';
import box5Image from './images/box5_image.jpg';
import heroImage from './images/hero_image.jpg';
import amazonLogo from './images/shopfy.png';
import flagImage from './images/flag.png';

const AmazonClone = () => {
  const boxTitles = [
    'Curtains and Bedsheets',
    'Facial Products',
    'Furniture & Chairs',
    'Smartphones for you',
    'Makeup Kits',
  ];

  const boxImages = [
    box1Image,
    box2Image,
    box3Image,
    box4Image,
    box5Image,
  ];

  return (
    <>
      <header>
        <div className="navbar border">
          <div className="nav-logo border">
            <div className="logo">
              <img src={amazonLogo} alt="Amazon Logo" style={{ height: '60px', width: '100px' }} />
            </div>
          </div>

          <div className="address border">
            <p className="one">Delivery to</p>
            <div className="address-icon">
              <FontAwesomeIcon icon={faLocationDot} />
              <p className="two">India</p>
            </div>
          </div>

          <div className="nav-search">
            <select className="search-one">
              <option>All</option>
            </select>
            <input className="search-two" placeholder="Search Amazon.in" />
            <div className="search-icon">
              <FontAwesomeIcon icon={faMagnifyingGlass} />
            </div>
          </div>

          <div className="country border">
            <img src={flagImage} alt="Flag" />
            <div className="lang">EN</div>
            <select className="cl"></select>
          </div>

          <div className="message border">
            <p className="greet"><span>Hello, sign in</span></p>
            <p className="acc">Accounts & Lists</p>
          </div>

          <div className="down">
            <select></select>
          </div>

          <div className="message2 border">
            <p className="feed"><span>Returns</span></p>
            <p className="back">& Orders</p>
          </div>

          <div className="navcart border">
            <FontAwesomeIcon icon={faCartShopping} />
            <p className="cart">Cart</p>
          </div>
        </div>

        <div className="panel">
          <div className="panel-all">
            <FontAwesomeIcon icon={faList} />
            All
          </div>
          <div>
            <ul className="hidden-list">
              <li>Option 1</li>
              <li>Option 2</li>
              <li>Option 3</li>
            </ul>
          </div>
          <div className="panel-ops">
            <p> miniTv</p>
            <p>Sell</p>
            <p>Best sellers</p>
            <p>Mobiles</p>
            <p>Today's Deals</p>
            <p>Prime</p>
          </div>
          <div className="shop">
            <p>Shop electronics now</p>
          </div>
        </div>
      </header>

      <div className="hero" style={{ backgroundImage: `url(${heroImage})` }}>
        <div className="hero-mes">
          <p>
            You are on amazon.com. You can also shop on Amazon India for millions
            of products with fast local delivery.{' '}
            <a href="https://www.amazon.in/">Click here to go to Amazon</a>
          </p>
        </div>
      </div>

      <div className="shopsection">
  {[box1Image, box2Image, box3Image, box4Image, box5Image].map((img, idx) => (
    <div key={idx} className="box">
      <div className="box-cont">
        <h3>{['Curtains and Bedsheets', 'Facial Products', 'Furniture & Chairs', 'Smartphones for you', 'Makeup Kits'][idx]}</h3>
        <div className="box-img" style={{ backgroundImage: `url(${img})` }}></div>
        <p>See more</p>
      </div>
      
    </div>
        ))}
        
      </div>
           <div className="shopsection">
  {[box1Image, box2Image, box3Image, box4Image, box5Image].map((img, idx) => (
    <div key={idx} className="box">
      <div className="box-cont">
        <h3>{['Curtains and Bedsheets', 'Facial Products', 'Furniture & Chairs', 'Smartphones for you', 'Makeup Kits'][idx]}</h3>
        <div className="box-img" style={{ backgroundImage: `url(${img})` }}></div>
        <p>See more</p>
      </div>
      
    </div>
        ))}
        
      </div>
      
    </>
  );
};

export default AmazonClone;
