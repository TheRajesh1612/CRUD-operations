import React, { useState } from "react";

const Form = (props) => {

    let[products, setProducts]= useState(props.data)

    let handleFormData= (event)=>{
        const{name,value}= event.target;
        setProducts({...products,
            [name]:value
        })
    }
  return (
    <>
      <div className="form-overlay">
        <form>
            <div className="form-group">
                <label>Name</label>
                <input className="form-control mt-2" type="text" name="title" 
                value={products.title}
                onChange={handleFormData}
                placeholder="Enter Product"/>
            </div>

            <div className="form-group">
                <label>Price</label>
                <input className="form-control mt-2" type="number" name="price" 
                value={products.price}
                onChange={handleFormData}
                placeholder="Enter Price"/>
            </div>

            <div className="form-group">
                <label>Category</label>
                <select className="form-control mt-2" 
                value={products.category}
                onChange={handleFormData}
                name="category">
                    <option value="">Select Category</option>
                    <option value={'Electronics'}>Electronics</option>
                    <option value={'Footwear'}>Footwear</option>
                    <option value={'Audio'}>Audio</option>
                    <option value={'Computers'}>Computers</option>
                    <option value={'Photography'}>Photography</option>
                    <option value={'Clothing'}>Clothing</option>
                    <option value={'Books'}>Books</option>
                    <option value={'Accessories'}>Accessories</option>
                </select>
            </div>

            <button className="btn btn-primary float-end"
            onClick={(event)=>{
                event.preventDefault();
                props.addProducts(products);
                props.closeForm();
            }}>Send</button>
            <button className="btn btn-danger float-end"
            onClick={(event)=>{
                event.preventDefault();
                props.closeForm();
            }}>Cancel</button>
        </form>
      </div>
    </>
  );
};

export default Form;
