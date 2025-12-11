
import './App.css'

function App() {
  

  return (
    <div className=' flex flex-col justify-center w-full p-0 '>
      <section className='w-full bg-white items-center flex flex-col gap-12 py-20' >
           <h1 className='text-[40px] tracking-[0.25px] leading-[120%] max-w-lg font-semibold text-center'>What makes us different makes them stronger</h1>

           <div className='flex gap-[30px] justfy-center items-center'>
              <div className='flex-col flex gap-20'>
                <div className='flex gap-6'>
                   <img src='./food 1.png' alt='food' className='h-15 w-15'/>
                    <div className="flex-col gap-2 flex items-start ">
                      <p className='pText'>Real food </p>
                      <p className='subText max-w-[286px]'>Wholesome recipes for dogs with real meat and veggies.</p>
                    </div>
                </div>
                <div className='flex gap-6'>
                   <img src='./pet-bowl 1.png' alt='food' className='h-15 w-15'/>
                    <div className="flex-col gap-2 flex items-start ">
                      <p className='pText'>Premium Ingredients </p>
                      <p className='subText max-w-[286px]'>Elevating pet care with unmatched safety and quality.</p>
                    </div>
                </div>
              </div>
              <img src='./HeroImage.png' alt='HeroImage' className='w-[370px] h-[370px]'/>

               <div className='flex-col flex gap-20'>
                <div className='flex gap-6'>
                   <img src='./pet-food 1.png' alt='food' className='h-15 w-15'/>
                    <div className="flex-col gap-2 flex items-start ">
                      <p className='pText'>Made Fresh </p>
                      <p className='subText max-w-[286px]'>We prioritize maintaining the integrity of whole foods and nutrition.</p>
                    </div>
                </div>
                <div className='flex gap-6'>
                   <img src='./pet-bowl 1.png' alt='food' className='h-15 w-15'/>
                    <div className="flex-col gap-2 flex items-start ">
                      <p className='pText'>Vet Developed </p>
                      <p className='subText max-w-[286px]'>We raise the bar for dog nutrition, surpassing industry expectations.</p>
                    </div>
                </div>
              </div>
           </div>

           <button className='bg-[#EE6F4B] py-3 px-10 text-white cursor-pointer rounded-md'>Get your dog's healthy meal today!</button>
           <div className='flex gap-2'>
            <img src='./shield-check.svg'  alt='icon' className="text-[#424153]"/>
            <p className='text-[13px] text-[#424153]'>30-day money back guarantee</p>
            <img src='Payments.png'  alt='icon' className=""/>
           </div>
      </section>

      <section className=' bg-[#F8F8F8] py-20 gap-[30px] flex items-center justify-center '>
        <div className='flex gap-12 justify-center items-center w-full px-8'>
          {/* Right Content */}
          <div className='flex flex-col gap-8 max-w-[500px] '>
            <h2 className='text-[40px] text-start font-semibold leading-[120%] tracking-[0.25px] text-[#424153]'>
              Nutrition is the foundation for longer, healthier lives in dogs.
            </h2>

            <p className='text-[16px] text-start font-medium leading-[150%] tracking-[0.5px] text-[#424153] '>
              Invest in your dog's future with our scientifically formulated superfood-powered supplements. Give them the nutrition they deserve and watch them thrive with vitality, energy, and the joy of a longer, healthier life.
            </p>

            {/* Key Points */}
            <div className='flex flex-col gap-6'>
              <h1 className='text-start pText'>Key Points:</h1>
              
              <div className='flex gap-3 border-b border-gray-50 pb-4'>
                <p className='text-[33px] font-bold leading-[150%] tracking-[0.5px]  text-[#EE6F4B]'>
                  97%
                </p>
                <p className='text-subText text-start '>Dogs choose our dog food over leading brands because of its real functional ingredients and delicious flavor.</p>
              </div>

              <div className='flex gap-3 border-b border-gray-50 pb-4'>
                <p className='text-[33px] font-bold leading-[150%] tracking-[0.5px]  text-[#EE6F4B]'>
                  84%
                </p>
                <p className='text-subText text-start '>Our dog food provides superior nutrition and a patented probiotic for optimal nutrient absorption.</p>
              </div>

              <div className='flex gap-3 border-b border-gray-50 pb-4'>
                <p className='text-[33px] font-bold leading-[150%] tracking-[0.5px]  text-[#EE6F4B]'>
                  92%
                </p>
                <p className='text-subText text-start '>Our dog food's high protein and fat digestibility contribute to ideal stool quality.</p>
              </div>
            </div>

            {/* Button */}
            <button className='bg-[#EE6F4B] py-3 px-10 text-white cursor-pointer rounded-md w-fit'>
              Give your furry friend the gift of wholesome nutrition
            </button>
          </div>

          <img src='./Dog1.png' alt='nutrition' className='w-[570px] h-[570px] shrink-0'/>

        </div>
      </section>

      {/* Section 1 - Image Left, Text Right */}
      <section className='w-full bg-white py-20 flex items-center justify-center'>
        <div className='flex gap-[80px] items-center max-w-[1200px] w-full px-8'>
          <img src='./Dog2.png' alt='section1' className='w-[570px] h-[489px] shrink-0'/>
          
          <div className='flex flex-col gap-6'>
            <h2  className='text-[40px] tracking-[0.25px] leading-[120%] max-w-lg font-semibold text-start'>Improve overall gastrointestinal health for better nutrient absorption</h2>
            <p className='subText '>Our carefully crafted formulas are designed to support your dog's overall health and wellness. Each ingredient is selected for its nutritional value and effectiveness in promoting vitality and longevity.</p>
          </div>
        </div>
      </section>

      <section className='w-full bg-white py-20 flex-row-reverse flex items-center justify-center'>
        <div className='flex gap-20 items-center max-w-[1200px] w-full px-8'>
          <div className='flex flex-col gap-6 w-[570px] ' >
            <h2  className='text-[40px] tracking-[0.25px] leading-[120%] max-w-lg font-semibold text-start'>Prebiotics nourish the beneficial gut bacteria, supporting digestive health</h2>
            <p className='subText '>Our dog food formula contains carefully selected prebiotics that work in harmony with the gut microbiota, providing the necessary nutrients for the growth and maintenance of beneficial bacteria, ultimately supporting digestive health.</p>
          </div>

          <img src='./Dog3.png' alt='section1' className='w-[570px] h-[489px] shrink-0'/>
          
          
        </div>
      </section>


     
     
    </div>
  )
}

export default App
