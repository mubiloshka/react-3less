import React from 'react'
import logo from './assets/Group 1.png'
import rec1 from './assets/Rectangle 2-2.png'
import rec2 from './assets/Rectangle 2-3.png'
import rec3 from './assets/Rectangle 2-4.png'
import rec4 from './assets/Rectangle 2-5.png'
import rec5 from './assets/Rectangle 2-6.png'
import rec6 from './assets/Rectangle 2.png'

const App = () => {
  return (
    <div>
      <header className="header bg-[#282829] w-9xl h-[70px] text-amber-50">
        <nav className="nav flex">
          <img src={logo} alt="" className='ml-50 mt-5 '/>
          <ul className='flex gap-30 ml-70 mt-5'>
            <li>Home</li>
            <li>About</li>
            <li>Services</li>
            <li>Work</li>
            <li>Blog</li>
          </ul>
        </nav>
      </header>

      <section className="section">
         <h1 className='font-medium text-8xl  mt-30 text-center'>We are your <br/>MateDesigners</h1>
        <div className="kartochki flex justify-between flex-wrap gap-20 m-10 mt-30">

          <div className="card w-sm h-[136] flex-col text-center">
            <img src={rec1} alt="" />
            <h1 className='text-4xl font-medium pt-3 pb-3'>Ghost UXWriter</h1>
            <p className='text-sm font-normal'>All of us, designers, at least once per career became an illustrator, copyrighter and only God knows whom else. Out of the question it’s useful and interesting experience, but when we have some time limits we need a special magic.</p>
          </div>

          <div className="card w-sm h-[136] flex-col text-center">
            <img src={rec2} alt="" />
            <h1 className='text-4xl font-medium pt-3 pb-3'>Content Reel</h1>
            <p className='text-sm font-normal'>All of us, designers, at least once per career became an illustrator, copyrighter and only God knows whom else. Out of the question it’s useful and interesting experience, but when we have some time limits we need a special magic.</p>
          </div>

          <div className="card w-sm h-[136] flex-col text-center">
            <img src={rec3} alt="" />
            <h1 className='text-4xl font-medium pt-3 pb-3'>Status Annotations</h1>
            <p className='text-sm font-normal'>All of us, designers, at least once per career became an illustrator, copyrighter and only God knows whom else. Out of the question it’s useful and interesting experience, but when we have some time limits we need a special magic.</p>
          </div>

          <div className="card w-sm h-[136] flex-col text-center">
            <img src={rec4} alt="" />
            <h1 className='text-4xl font-medium pt-3 pb-3'>Ghost UXWriter</h1>
            <p className='text-sm font-normal'>All of us, designers, at least once per career became an illustrator, copyrighter and only God knows whom else. Out of the question it’s useful and interesting experience, but when we have some time limits we need a special magic.</p>
          </div>

          <div className="card w-sm h-[136] flex-col text-center">
            <img src={rec5} alt="" />
            <h1 className='text-4xl font-medium pt-3 pb-3'>Content Reel</h1>
            <p className='text-sm font-normal'>All of us, designers, at least once per career became an illustrator, copyrighter and only God knows whom else. Out of the question it’s useful and interesting experience, but when we have some time limits we need a special magic.</p>
          </div>

          <div className="card w-sm h-[136] flex-col text-center">
            <img src={rec6} alt="" />
            <h1 className='text-4xl font-medium pt-3 pb-3'>Status Annotations</h1>
            <p className='text-sm font-normal'>All of us, designers, at least once per career became an illustrator, copyrighter and only God knows whom else. Out of the question it’s useful and interesting experience, but when we have some time limits we need a special magic.</p>
          </div>
        

        




        </div>
      </section>

       <footer className="header bg-[#282829] w-9xl h-[70px] text-amber-50">
        <nav className="nav flex">
          <img src={logo} alt="" className='ml-50 mt-5 '/>
          <ul className='flex gap-30 ml-70 mt-5'>
            <li>Home</li>
            <li>About</li>
            <li>Services</li>
            <li>Work</li>
            <li>Blog</li>
          </ul>
        </nav>
      </footer>
    </div>
  )
}

export default App