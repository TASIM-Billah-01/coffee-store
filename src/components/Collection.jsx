import image from '../assets/Group 68.png'
import image1 from '../assets/Group 1.png'
import image2 from '../assets/Rectangle 1.png'
import { Link, useLoaderData } from 'react-router-dom';
import { useState } from 'react';
import Swal from 'sweetalert2';
const Collection = () => {
    const loaderData = useLoaderData();
    const [data, setData] = useState(loaderData)
    console.log(data);
    
    const handleDelet = e => {
      console.log(e);
      fetch(`http://localhost:5000/coffee/${e}`, {
        method : "DELETE"
      })
      .then(res => res.json())
      .then(result => {
        console.log(result);
        
        if(result.deletedCount>0) {
          Swal.fire(
                      'Deleted!',
                      'Your file has been deleted.',
                      'success'
                    );
          const filter = data.filter(item => item._id !== e);
          setData(filter)
        }
      })
    }

    return (
        <div>
            <section className='relative'>

                <img src={image} alt="" className='h-56 sm:h-full object-cover '/>           
                <article className='absolute inset-0'>
                    <section className=''>
                        <img src={image2} alt="" className='w-full h-12' />
                        <section className='  p-4 flex justify-center'>

                        <img src={image1} alt="" className='absolute top-0 h-12 flex justify-center  ' />
                        </section>
                    </section>
                </article> 
            </section>

            
            
    <div className="sm:p-6 p-3">
      <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
        Coffee Collection
      </h2>

      <section className="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6 ">
        {data.map((item) => (
          <div key={item._id} className="bg-white shadow-lg rounded-sm sm:rounded-xl overflow-hidden   flex flex-col sm:flex-row sm:justify-between">

            <div className="sm:p-2 sm:flex justify-between">
              
              <div className="overflow-hidden rounded-lg">
<div className="overflow-hidden rounded-lg">
  <img
    src={item.photo}
    alt={item.name}
    className="
      w-full
      px-3
      h-44
      sm:h-36
      md:h-40
      lg:h-44
      xl:h-52
      object-cover
      transition-transform duration-300
      hover:scale-110
    "
  />
</div>


                {/* <img src={item.photo} alt={item.name} className="w-full h-44 sm:h-24 xl:h-52 object-cover    transition-transform duration-300  hover:scale-150 "/> */}
              </div>

   
            <div className="px-4 my-2 sm:my-0 sm:px-0 ">    
              <h3 className="text-lg xl:text-xl font-semibold text-gray-800 mb-2">
                {item.name}
              </h3>
              <p className="text-gray-600 mb-1">
                <span className="font-medium">Quantity:</span> {item.quantity}
              </p>
              <p className="text-gray-600 mb-1">
                <span className="font-medium">Supplier:</span> {item.supplier}
              </p>
              <p className="text-gray-600 mb-3">
                <span className="font-medium">Taste:</span> {item.taste}
              </p>
            </div>

            </div>

              <div className="space-y-3  p-3">
                <button className="px-3 mb-4 sm:mb-0 block py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition">
                  View
                </button>
                <Link to={`/edit/${item._id}`} className="px-3 py-1   sm:block bg-yellow-400 text-white rounded hover:bg-yellow-500 transition">
                  Edit
                </Link>
                <button onClick={() => handleDelet(item._id)} className="px-3 py-1 bg-red-500 block text-white rounded hover:bg-red-600 transition">
                  X
                </button>
              </div>
          </div>
        ))}
      </section>
      
    </div>



        </div>
    );
};

export default Collection;