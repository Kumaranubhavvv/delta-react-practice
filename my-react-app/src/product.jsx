// import "./product.css";

// function Product({ title, price, features }) {
//   // const list=features.map((feature)=><li>{features}</li>)
//  if(price>30000){
//   return (
//     <div className="product">
//       <h3>Product: {title}</h3>
//       <h5>Price: ₹{price}</h5>
//      {/* <p>{features.map((features)=>(<li>{features}</li>))}</p> */}
//       <p>Discount of 5%</p>
     
//     </div>
//   );
// }else{
//   return(
//     <div className="product">
//     <h3>{title}</h3>
//     <h5>price:{price}</h5>
//     </div>
//   );
//   }
// }

// export default Product;

import "./product.css";

function Product({ title, price ,features}) {
  let styles={backgroundColor:price>30000?"yellow": ""};

  return (
    <div className="product" style={styles}>
      <h3>{title}</h3>
      <h5>Price: ₹{price}</h5>

      {price > 30000 && <p>Discount of 5%</p>}
    </div>
  );
}

export default Product;
 
