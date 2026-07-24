import React from 'react'

const RightCardContent = (props) => {
  return (
    <div className='absolute top-0 left-0 h-full w-full p-6 flex flex-col justify-between'>
        <h2 className='bg-white rounded-full h-10 w-10 flex justify-center items-center text-2xl font-semibold'>{props.id+1}</h2>
        <div>
            <p className='leading-normal text-white mb-10'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Temporibus quod, nobis, libero ipsam veniam et reprehenderit autem consectetur similique hic explicabo, accusamus id cum mollitia optio atque suscipit doloremque dolores.</p>
            <div className='flex justify-between'>
                <button style={{backgroundColor:props.color}} className ='text-white font-medium px-7 py-2 rounded-full'>{props.tag}</button>
                <button style={{backgroundColor:props.color}} className ='text-white font-medium px-3 py-2 rounded-full'><i className='ri-arrow-right-line'></i></button>
            </div>
        </div>
       </div>
  )
}

export default RightCardContent
