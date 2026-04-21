import React from 'react'

const App = () => {

  // osh (palov) counter
  const [CounPalov, setCounPalov] = React.useState(0)

  function oshBtnPlus() {
    setCounPalov(CounPalov + 1)
  }

  function oshBtnMinus() {
    if (CounPalov > 0) {
      setCounPalov(CounPalov - 1)
    }
  }

  // shashlik counter
  const [CounShashlik, setCounShashlik] = React.useState(0)

  function shashlikBtnPlus() {
    setCounShashlik(CounShashlik + 1)
  }

  function shashlikBtnMinus() {
    if (CounShashlik > 0) {
      setCounShashlik(CounShashlik - 1)
    }
  }

  // somsa counter
  const [CounSomsa, setCounSomsa] = React.useState(0)

  function somsaBtnPlus() {
    setCounSomsa(CounSomsa + 1)
  }

  function somsaBtnMinus() {
    if (CounSomsa > 0) {
      setCounSomsa(CounSomsa - 1)
    }
  } 

  // choy counter
  const [CounChoy, setCounChoy] = React.useState(0)

  function choyBtnPlus() {
    setCounChoy(CounChoy + 1)
  }

  function choyBtnMinus() {
    if (CounChoy > 0) {
      setCounChoy(CounChoy - 1)
    }
  }


  // umumiy narx
  const totalPrice = (CounPalov * 35000) + (CounShashlik * 15000) + (CounSomsa * 8000) + (CounChoy * 5000)

  // tax 
  const tax = totalPrice * 0.10


  return (
    <>
      <div className="relative min-h-screen block m-auto items-center justify-center overflow-hidden">

        {/* 🔥 BACKGROUND */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute w-72 h-72 bg-blue-400 rounded-full blur-3xl opacity-30 top-10 left-10"></div>
          <div className="absolute w-72 h-72 bg-purple-400 rounded-full blur-3xl opacity-30 bottom-10 right-10"></div>
          <div className="absolute w-72 h-72 bg-pink-400 rounded-full blur-3xl opacity-30 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute inset-0 bg-linear-to-br from-blue-100 via-white to-purple-100"></div>
        </div>

        {/* menu */}
        <h1 className='text-center mb-2 text-3xl text-blue-500 pt-2'>Smart Menu</h1>

        <div className='relative'>
          <div className='font-bold w-150 mb-3 bg-gray-300 rounded-xl m-auto items-center p-3'>
            <div className='flex items-center'>
              <h3>🥘</h3>
              <p>Osh (Palov)</p>
            </div>
            <p>35.000 so`m</p>

            <div className='flex items-center justify-end gap-2 absolute top-5.5 right-60'>
              <button onClick={oshBtnMinus} className='hover:bg-green-400 text-black hover:text-black py-1 px-3 rounded-lg bg-white'>-</button>
              <p>{CounPalov}</p>
              <button onClick={oshBtnPlus} className='hover:bg-green-400 text-black hover:text-black py-1 px-3 rounded-lg bg-white'>+</button>
            </div>
          </div>
          <div className='font-bold w-150 mb-3 bg-gray-300 rounded-xl m-auto items-center p-3'>
            <div className='flex items-center'>
              <h3>🍖</h3>
              <p>Shashlik </p>
            </div>
            <p>15.000 so`m</p>

            <div className='flex items-center justify-end gap-2 absolute top-25.5 right-60'>
              <button onClick={shashlikBtnMinus} className='hover:bg-green-400 text-black hover:text-black py-1 px-3 rounded-lg bg-white'>-</button>
              <span>{CounShashlik}</span>
              <button onClick={shashlikBtnPlus} className='hover:bg-green-400 text-black hover:text-black py-1 px-3 rounded-lg bg-white'>+</button>
            </div>
          </div>
          <div className='font-bold w-150 mb-3 bg-gray-300 rounded-xl m-auto items-center p-3'>
            <div className='flex items-center'>
              <h3>🥟</h3>
              <p>Somsa </p>
            </div>
            <p>8.000 so`m</p>

            <div className='flex items-center justify-end gap-2 absolute top-47 right-60'>
              <button onClick={somsaBtnMinus} className='hover:bg-green-400 text-black hover:text-black py-1 px-3 rounded-lg bg-white'>-</button>
              <span>{CounSomsa}</span>
              <button onClick={somsaBtnPlus} className='hover:bg-green-400 text-black hover:text-black py-1 px-3 rounded-lg bg-white'>+</button>
            </div>
          </div>
          <div className='font-bold w-150 mb-3 bg-gray-300 rounded-xl m-auto items-center p-3'>
            <div className='flex items-center'>
              <h3>🍵</h3>
              <p>Choy </p>
            </div>
            <p>5.000 so`m</p>

            <div className='flex items-center justify-end gap-2 absolute top-68 right-60'>
              <button onClick={choyBtnMinus} className='hover:bg-green-400 text-black hover:text-black py-1 px-3 rounded-lg bg-white'>-</button>
              <span>{CounChoy}</span>
              <button onClick={choyBtnPlus} className='hover:bg-green-400 text-black hover:text-black py-1 px-3 rounded-lg bg-white'>+</button>
            </div>
          </div>
        </div>

        <div className='m-auto text-center w-150 rounded-xl p-3 bg-gray-300 hover:bg-red-500'>
          <p className='font-bold flex items-center justify-end'>Umumiy narx: {totalPrice} so`m</p>
          <p className='flex items-center justify-end font-bold'>Tax: {tax} so`m</p>

          <button className='bg-blue-500 text-white py-2 px-4 w-50 hover:bg-yellow-300 rounded-lg hover:text-black hover:font-bold'>Buy Now</button>
        </div>
      </div>
    </>
  )
}

export default App