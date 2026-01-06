import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";

const Edit = () => {
  const navigate = useNavigate();
//   const loc = useLocation();
  const {id} = useParams();
//   console.log(loc1);
  
  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;

    const name = form.name.value;
    const quantity = form.quantity.value;
    const supplier = form.supplier.value;
    const taste = form.taste.value;
    const category = form.category.value;
    const details = form.details.value;
    const photo = form.photo.value;

    const coffee = { name, quantity, supplier, taste, category, details, photo };

    fetch(`http://localhost:5000/coffee/${id}`, {
      method : "PATCH",
      headers : {
       'content-type' :'application/json'
      },
      body : JSON.stringify(coffee)
    })
    .then(res => res.json())
    .then(data => {
  if (data.modifiedCount > 0) {
    Swal.fire({
      title: 'Success',
      text: 'Coffee added successfully',
      icon: 'success',
      confirmButtonText: 'Okay'
    });
    form.reset(); // Reset form fields
    navigate('/collection')
  }
});

  };


  return (
    <div className=" p-4 sm:p-6 bg-gray-200  rounded">
<h2 className="text-3xl font-bold text-center mb-4">
  Update Coffee
</h2>


      <form onSubmit={handleSubmit}>
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-white p-5 sm:p-6 rounded-lg shadow">
          <div>
            <label className="block font-semibold mb-1">Name</label>
            <input type="text" name="name" placeholder="Enter coffee name" className="w-full border px-3 py-2 rounded" />
          </div>

          <div>
            <label className="block font-semibold mb-1">Available Quantity</label>
            <input type="text" name="quantity" placeholder="Enter available quantity" className="w-full border px-3 py-2 rounded" />
          </div>

          <div>
            <label className="block font-semibold mb-1">Supplier</label>
            <input type="text" name="supplier" placeholder="Enter coffee supplier" className="w-full border px-3 py-2 rounded" />
          </div>

          <div>
            <label className="block font-semibold mb-1">Taste</label>
            <input type="text" name="taste" placeholder="Enter coffee taste" className="w-full border px-3 py-2 rounded" />
          </div>

          <div>
            <label className="block font-semibold mb-1">Category</label>
            <input type="text" name="category" placeholder="Enter coffee category" className="w-full border px-3 py-2 rounded" />
          </div>

          <div>
            <label className="block font-semibold mb-1">Details</label>
            <input type="text" name="details" placeholder="Enter coffee details" className="w-full border px-3 py-2 rounded" />
          </div>

          <div className="md:col-span-2">
            <label className="block font-semibold mb-1">Photo</label>
            <input type="text" name="photo" placeholder="Enter photo URL" className="w-full border px-3 py-2 rounded" />
          </div>

          <div className="sm:col-span-2 flex justify-center">
            <button type="submit" className="sm:w-[75%] xl:w-[50%]  w-full bg-amber-600 text-white py-2 xl:py-2.5 rounded font-semibold">
              Update Coffee
            </button>
          </div>
        </section>
      </form>
      <div className="flex justify-center my-6">

{/* <Link
  to="/"
  className="inline-block px-5 py-2 rounded-lg bg-blue-600 text-white font-semibold 
  hover:bg-blue-700 transition duration-300"
>
  Back to Home
</Link> */}
  </div>
    </div>
  );
};

export default Edit;

