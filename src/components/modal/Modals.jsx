import React, { useState } from "react";

const Modals = ({hide}) => {
    
  const [category, setCategory] = useState("");

  const addcategory = async () => {
    try {
      const resp = await axios.post("https://devnode.foodonreels.com:6163/api/admin/category/add");

      if(resp.status == 200){
        hide(false)
      }

    } catch (error) {
        console.log(error);
    }
  };

  return (
    <section className="text-gray-600 body-font relative">
      <div className="container px-5 my-10 mx-auto bg-slate-300 rounded-2xl">
        <div className="lg:w-1/2 md:w-2/3 mx-auto">
          <div className="flex">
            <div className="p-2 w-1/2">
              <div className="relative">
                <input
                  type="text"
                  id="name"
                  name="category"
                  value={category}
                  onChange={(e) => setCategory(e.target.category)}
                  placeholder="category"
                  className="w-full bg-gray-100 bg-opacity-50 rounded border border-gray-300 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"
                />
              </div>
            </div>
            <div className="p-2 w-full">
              <button
                onClick={addcategory}
                className="flex mx-auto text-white bg-indigo-500 border-0 py-2 px-8 focus:outline-none hover:bg-indigo-600 rounded text-lg"
              >
                Add Category
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Modals;
