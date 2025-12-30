import axios from 'axios';
import  { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';

export default function EditProduct() {

    const { id } = useParams();

    useEffect(()=>{

        axios.get("https://e-commerce-image-latest.onrender.com/store/find/product?id="+id)
        .then(
            (res)=>{
                console.log(res.data);
                setIdVal(res.data.id);
                setTitle(res.data.title);
                setDescription(res.data.description);
                setStock(res.data.stock);
                setPurchasePrice(res.data.purchasePrice);
                setSalesPrice(res.data.salesPrice);
                //setFile(res.data.imgUrl);
            }
        );
    },[]);

    const goToProducts = useNavigate();
const [idVal,setIdVal] = useState('');
    const [title,setTitle] = useState('');
    const [description,setDescription] = useState('');
    const [stock,setStock] = useState('');
    const [purchasePrice,setPurchasePrice] = useState('');
    const [salesPrice,setSalesPrice] = useState('');

    const [file, setFile] = useState(null)
    
    const handleFileChange = (e:any) => {
    // Get the first file from the input selection
    setFile(e.target.files[0]);
  }
    const setTitleVal = (e:any)=>{
        setTitle(e.target.value);
        //console.log(e.target.value);
    }

    const setDescriptionVal = (e:any)=>{
        //console.log(e.target.value)
        setDescription(e.target.value);
        
    }

    const setStockVal = (e:any)=>{
        //console.log(e.target.value)
        setStock(e.target.value);
    }
    const setPPriceVal = (e:any)=>{
        //console.log(e.target.value)
        setPurchasePrice(e.target.value);
    }
    const setSPriceVal = (e:any)=>{
        //console.log(e.target.value)
        setSalesPrice(e.target.value);
    }
const sendImage = ()=>{

  console.log("sending image...");

  const formData = new FormData();
    
    // Append the text data
   formData.append('id',idVal);
    formData.append('title', title);
    formData.append('description', description);
    formData.append('imgUrl', "dummy");
    formData.append('purchasePrice', purchasePrice);
    formData.append('salesPrice', salesPrice);
    formData.append('category', "sample");
    formData.append('stock', stock);
    if (file) {
      formData.append('file', file);
    }
   
    axios.post("https://e-commerce-image-latest.onrender.com/store/add/product",formData,
        {
          headers: {
            // This header is important for the backend to correctly parse the file and text data
            'Content-Type': 'multipart/form-data', 
          },
        }).then(
        (res)=>{
            console.log(res.data);
            goToProducts("/products");
        }
    ); 
       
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
                <i className="fas fa-shopping-cart"></i> Products
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="/account">
                <i className="far fa-user"></i> Accounts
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
    <div className="container tm-mt-big tm-mb-big">
      <div className="row">
        <div className="col-xl-9 col-lg-10 col-md-12 col-sm-12 mx-auto">
          <div className="tm-bg-primary-dark tm-block tm-block-h-auto">
            <div className="row">
              <div className="col-12">
                <h2 className="tm-block-title d-inline-block">Edit Product</h2>
              </div>
            </div>
            <div className="row tm-edit-product-row">
              <div className="col-xl-6 col-lg-6 col-md-12">
               
                  <div className="form-group mb-3">
                    <label
                      >Product Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      onChange={setTitleVal}
                      type="text"
                      value={title}
                      className="form-control validate"
                      required
                    />
                  </div>
                  <div className="form-group mb-3">
                    <label
                      >Description</label
                    >
                    <textarea
                    onChange={setDescriptionVal}
                      className="form-control validate"
                      value={description}
                      required
                    ></textarea>
                  </div>
                  <div className="form-group mb-3">
                     <label
                            
                            >Stock
                          </label>
                          <input
                          value={stock}
                          onChange={setStockVal}
                            id="expire_date"
                            name="expire_date"
                            type="text"
                            className="form-control validate"
                            
                          />
                  </div>
                  <div className="row">
                      <div className="form-group mb-3 col-xs-12 col-sm-6">
                          <label
                            
                            >Purchase Price
                          </label>
                          <input
                          value={purchasePrice}
                          onChange={setPPriceVal}
                            id="expire_date"
                            name="expire_date"
                            type="text"
                            className="form-control validate"
                            data-large-mode="true"
                          />
                        </div>
                        <div className="form-group mb-3 col-xs-12 col-sm-6">
                          <label
                            
                            >Sales Price
                          </label>
                          <input
                          value={salesPrice}
                          onChange={setSPriceVal}
                            id="stock"
                            name="stock"
                            type="text"
                            className="form-control validate"
                            required
                          />
                        </div>
                  </div>
                  
              </div>
              <div className="col-xl-6 col-lg-6 col-md-12 mx-auto mb-4">
                <div className="custom-file mt-3 mb-3">
                
                 <input
                 type="file" name="image" accept="image/*" onChange={handleFileChange} required />
                </div>
              </div>
              <div className="col-12">
                <button type="submit" 
                onClick={sendImage}
                className="btn btn-primary btn-block text-uppercase">Edit Product</button>
              </div>
            
            </div>
          </div>
        </div>
      </div>
    </div>


    </div>
  )
}
