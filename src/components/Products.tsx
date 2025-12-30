import axios from 'axios';
import  { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
interface MProduct{
  "id":string,
    "title": string,
        "description": string,
        "imgUrl": string,
        "purchasePrice": number,
        "salesPrice": number,
        "category": string,
        "stock": number
}
export default function Products() {


  const editProductPage = useNavigate();
  
const [allProducts,setAllProducts] = useState<MProduct[]>([]);

const getAllProducts = ()=>{
  try{
axios.get("https://e-commerce-image-latest.onrender.com/store/get/all")
    .then(
        (res)=>{
            console.log(res.data);
            setAllProducts(res.data);
        }
    );

}catch(err){console.log(err)}
    

}

useEffect(()=>{
getAllProducts();

},[]);

const deleteProduct = (id:any)=>{
  console.log("delete--->"+id);
  axios.delete("https://e-commerce-image-latest.onrender.com/store/delete/product?id="+id)
  .then(
    (res)=>{
      console.log(res.data);
      getAllProducts();
    }
  )
}
const updateProduct = (id:any)=>{
  console.log("update--->"+id);
  editProductPage("/editProduct/"+id);
}
  return (
    <div>

<nav className="navbar navbar-expand-xl">
      <div className="container h-100">
        <a className="navbar-brand" href="index.html">
          <h1 className="tm-site-title mb-0">Product Admin</h1>
        </a>
        <button
          className="navbar-toggler ml-auto mr-0"
          type="button"
          data-toggle="collapse"
          data-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <i className="fas fa-bars tm-nav-icon"></i>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav mx-auto h-100">
            <li className="nav-item">
              <a className="nav-link" href="/home">
                 Dashboard
                <span className="sr-only">(current)</span>
              </a>
            </li>
           
            <li className="nav-item">
              <a className="nav-link active" href="/products">
                 Products
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="/account">
                Accounts
              </a>
            </li>
            
          </ul>
          <ul className="navbar-nav">
            <li className="nav-item">
              <a className="nav-link d-block" href="/">
                Admin, <b>Logout</b>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
    <div className="container mt-8">
      <div className="row tm-content-row">
        <div className="col-sm-24 col-md-24 col-lg-8 col-xl-8 tm-block-col">
          <div className="tm-bg-primary-dark tm-block tm-block-products">
            <div className="tm-product-table-container">
              <table className="table table-hover tm-table-small tm-product-table">
                <thead>
                  <tr>
                    <th scope="col">&nbsp;</th>
                    <th scope="col">PRODUCT NAME</th>
                    <th scope="col">Description</th>
                    <th scope="col">STOCK</th>
                    <th scope="col">Purchase Price</th>
                     <th scope="col">Sales Price</th>
                   <th scope="col">Edit</th>
                   <th scope="col">Delete</th>
                  </tr>
                </thead>
                <tbody>
                {allProducts.map(
                (product)=>(
                 <tr>
                    <th scope="row">
                      <img src={product.imgUrl} width="100px" height="100px" />
                    </th>
                    <td className="tm-product-name">{product.title}</td>
                    <td>{product.description}</td>
                    <td>{product.stock}{" "}UNITS</td>
                    <td>${product.purchasePrice}</td>
                   <td>${product.salesPrice}</td>
                   <td><svg 
                   onClick={()=>updateProduct(product.id)}
                   xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-pen" viewBox="0 0 16 16">
  <path d="m13.498.795.149-.149a1.207 1.207 0 1 1 1.707 1.708l-.149.148a1.5 1.5 0 0 1-.059 2.059L4.854 14.854a.5.5 0 0 1-.233.131l-4 1a.5.5 0 0 1-.606-.606l1-4a.5.5 0 0 1 .131-.232l9.642-9.642a.5.5 0 0 0-.642.056L6.854 4.854a.5.5 0 1 1-.708-.708L9.44.854A1.5 1.5 0 0 1 11.5.796a1.5 1.5 0 0 1 1.998-.001m-.644.766a.5.5 0 0 0-.707 0L1.95 11.756l-.764 3.057 3.057-.764L14.44 3.854a.5.5 0 0 0 0-.708z"/>
</svg></td>
                   <td>
                    
                    <svg 
                    onClick={()=>deleteProduct(product.id)}
                    xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-trash" viewBox="0 0 16 16">
  <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z"/>
  <path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z"/>
</svg></td>

                  </tr>
                )
                )}
                 
                  
                </tbody>
              </table>
            </div>
            
            <a
              href="/addProduct"
              className="btn btn-primary btn-block text-uppercase mb-3">Add new product</a>
           
          </div>
        </div>
        
      </div>
    </div>


    </div>
  )
}
