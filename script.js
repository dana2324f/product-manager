let  productName= document.getElementById("productName");
let productPrice=document.getElementById("productPrice");
let productQuantity=document.getElementById("productQuantity");
let saveBtn =document.getElementById("saveBtn");
let message = document.getElementById("message");
let productList= document.getElementById("productList");

let products=[];
let editindex=null;

productName.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        e.preventDefault();
        productPrice.focus();
    }
});

productPrice.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        e.preventDefault();
        productQuantity.focus();
    }
});

productQuantity.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        e.preventDefault();
        saveBtn.focus();
    }
});

saveBtn.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        e.preventDefault();
        saveBtn.click();
    }
});

let savedProducts=localStorage.getItem("products");

if (savedProducts !==null){
products=JSON.parse(savedProducts);
}

function saveProducts(){
localStorage.setItem("products", JSON.stringify(products));
}

function displayProducts(){
    productList.innerHTML="";
    products.forEach(function(product , index){
        productList.innerHTML += `
        <div class ="product-card">
            <h3>${product.name}</h3>
            <p> Price:${product.price}</p>
            <p>Quantity:${product.quantity}</p>
            <button onclick = "editProduct(${index})">Edit </button>
            <button onclick = "deleteProduct(${index})">Delete </button>
          </div>  
          `
});
};
saveBtn.addEventListener("click", function(){

    if (
        productName.value.trim() === "" ||
        productPrice.value.trim() === "" ||
        productQuantity.value.trim() === ""
    ) {
        message.textContent = "Please fill in all fields.";
        message.style.color = "red";
        return;
    }
    let product = {
        name:productName.value,
        price:productPrice.value,
        quantity:productQuantity.value
    };
if (editindex===null){
    products.push(product);
    message.textContent="Product Added successfully";
}else{
    products[editindex]=product;
    editindex=null;
    saveBtn.textContent="Save Product";
    message.textContent="Product Saved Successfully";
}
    saveProducts();
    displayProducts();

    productName.value="";
     productPrice.value="";
     productQuantity.value="";

});
function editProduct(index){
productName.value=products[index].name;
productPrice.value=products[index].price;
 productQuantity.value=products[index].quantity;

 editindex = index;
 saveBtn.textContent = "Update Product";
}
function deleteProduct(index){
    products.splice(index,1);
        saveProducts();
    displayProducts();

    message.textContent="Product Deleted Successfully";
}
displayProducts();
productName.focus();
