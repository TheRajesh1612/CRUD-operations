import React from "react";

const Table = (props) => {
  return (
    <>
      <div className="table-container">
        <table className="table">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Price</th>
                    <th>Category</th>
                    <th>Action</th>
                </tr>
            </thead>

            <tbody>
                {
                    props.products.map(
                        (data)=>(
                            <tr key={data.id}>
                                <td>{data.id}</td>
                                <td>{data.title}</td>
                                <td>{data.price}</td>
                                <td>{data.category}</td>
                                <td>
                                    <button className="btn btn-primary m-1"
                                    onClick={()=>{
                                        props.showForm();
                                        props.edit(data);
                                    }}>Edit</button>
                                    <button className="btn btn-danger m-1"
                                    onClick={()=>{
                                        props.delete(data.id)
                                    }}>Delete</button>
                                </td>
                            </tr>
                        )
                    )
                }
            </tbody>
        </table>
      </div>
    </>
  );
};

export default Table;




