import React, { useEffect, useState } from "react";
import Table from "./Table";
import Form from "./Form";
import { deleteData, getData, postData, putData } from "./api";


const App = () => {

  let[products,setProducts]= useState([]);
  let[openForm, setOpenForm]= useState(false);

  let[edit, setEdit]= useState(false);

  let[initialProducts, setInitialProducts]= useState({
    title:'', price: '', category: ''
  })

  useEffect(
    ()=>{
      getProducts();
    },[]
  )

  let getProducts = async ()=>{
    let res = await getData();
    setProducts(res.data);
    console.log(res.data);
  }

  let deleteProducts = async (id)=>{
    await deleteData(id);
    getProducts();
  }

  let addProducts = async (products)=>{

    let data={
      title: products.title,
      price: products.price,
      category: products.category
    }
    if(edit){
      await putData(products.id, data);
      getProducts();
    }
    else{
    await postData(data)
    getProducts();
    }
  }

  let editProducts = async(data)=>{
    setInitialProducts(data);
    setEdit(true)
  }

  function handleForm(){
    setOpenForm(!openForm)
    setInitialProducts({
      title:'',
      price:'',
      category:''
    })
  }
  return (
    <>
      <div className=" container mt-5 w-75">
        <div className=" d-flex justify-content-between m-2">
          <h1 className="text-primary">CRUD Operations</h1>
          <button className="btn btn-primary"
          onClick={handleForm}>Add Products</button>
        </div>
        <Table products={products} delete={deleteProducts} showForm={handleForm} edit={editProducts}/>
        {openForm&& <Form closeForm={handleForm} data={initialProducts} addProducts={addProducts}/>}
      </div>
    </>
  );
};

export default App;
