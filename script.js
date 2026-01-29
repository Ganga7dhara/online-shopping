// back to login page
function backToLogin(){
    location.href = "./index.html";
}
function displayadminPro(){
    document.querySelector('.end-admin').classList.toggle('hidden');
}
function closeadminpro(){
    document.querySelector('.end-admin').classList.add('hidden');
    
}
// Admin page add items

// add items
let addProduct = document.querySelector('.addProduct');
// let updateProduct = document.querySelector('.updateProduct');

// product info
// let productId = document.querySelector('#productId');
let productImg = document.querySelector('#productImg');
let productName = document.querySelector('#productName');
let productQuantity = document.querySelector('#productQty');
let category = document.querySelector('#category');
let productPrice = document.querySelector('#productPrice');

let itemContainerChild = document.getElementById('item')
function addItems(){
    addProduct.classList.remove('hidden');
    document.getElementById('submitBtn').style.display = 'inline-block';
    document.getElementById('updatedValue').style.display = 'none';

}

function closeAddProduct(){
   
    addProduct.classList.add('hidden');
}
document.addEventListener('keydown', function(event){
    if (event.key == "Escape"){
        
        addProduct.classList.add('hidden');
    }
})
                            // img uploading 
                            
var myfile=document.querySelector('#productImg');
myfile.addEventListener("change",function (){
    var reader=new FileReader();
    reader.readAsDataURL(this.files[0]);
    reader.addEventListener("load",() => {
    localStorage.setItem("recentimg",reader.result);
    });
    });
    document.addEventListener('DOMContentLoaded',() => {
    getimg=localStorage.getItem("recentimg");
    });
function uploadImg(){
    if(document.getElementById('productImg').value == ''){
        alert("Select an image")
    } else {
        document.getElementById('myimg').setAttribute('src',localStorage.getItem('recentimg'))
    }
}




                                    // display products


var listItems=JSON.parse(localStorage.getItem("itemInfo"))?JSON.parse(localStorage.getItem("itemInfo")):[]
// console.log(listItems);
    var container=document.getElementById("addedItems");
    // let deleteProduct = document.querySelector('.deleteProduct');
let displayInfo = function(){
    
    listItems.forEach((element, index) => {
        // console.log(element);
        let html = `
            <div class="item">
            <img src="${element.productImg}  " alt="">
        <div class="hiddenNames">
            <p id='displayName'><strong>${element.productName}</strong></p>
            <p >Category :<span id="displayCategory" > ${element.category}</span></p>
            <p >Quantity :<span id="displayQuantity" > ${element.productQuantity}</span></p>
        </div>
        <p><span>Rs.${element.productPrice}</span></p>
        <button onclick="updateItems(${index})">edit</button> <button  onclick="handleDelete(${index})">delete</button> 
        </div>
            `
            container.innerHTML += html;
        });

} 
displayInfo();


// var productInfoArr = new Array();
let updatedData ;

  function submitFunction(){
  
    // let itemId = localStorage.getItem('itemId');
//    let myArray = 0;

    // itemId = localStorage.getItem
    // itemId = localStorage.getItem('itemId')?localStorage.getItem('itemId'):[];
     let myArray = JSON.parse(localStorage.getItem("itemId")) 
     if(myArray == null){
        myArray = 0;
     }
    productInfoArr =JSON.parse(localStorage.getItem("itemInfo"))?JSON.parse(localStorage.getItem("itemInfo")):[];
    if(productImg.value == "" || productName.value == "" || productPrice.value == "" || productQuantity.value == ""){
       alert("please enter given below values")
    } else{
       
         productInfoArr.push({
        "productId": Math.floor(Math.random() * 900) +100,
        "productName": productName.value,
        "productQuantity": productQuantity.value,
        "category": category.value,
        "productPrice": productPrice.value,
        "productImg": localStorage.getItem('recentimg')
      })                                
     localStorage.setItem("itemInfo", JSON.stringify(productInfoArr));
     
    myArray = Number(myArray) + 1;
    localStorage.setItem('itemId', myArray)
     console.log(itemId);
    }
   
    windows.reload();
   displayInfo();
}
var itemId = Math.floo;
let a = 10;
let b = a;
console.log(a);
 a = 30;
 a = a + 20 + 1;
 console.log(a,b);
 
// let submitBtn = document.querySelector('#submitBtn').addEventListener('click', submitFunction())

// add or delete items
let updateIndex = 0;
function updateItems(index){
   
    document.getElementById('submitBtn').style.display = 'none';
    document.getElementById('updatedValue').style.display = 'inline-block';
    addProduct.classList.remove('hidden');
    productInfoArr =JSON.parse(localStorage.getItem("itemInfo"))?JSON.parse(localStorage.getItem("itemInfo")):[];
console.log(productInfoArr[index].productName);
   productName.value = productInfoArr[index].productName;
    productQuantity.value = productInfoArr[index].productQuantity;
    productPrice.value = productInfoArr[index].productPrice;
    updateIndex = index;
    
}

 function submitUpdatedValue(){
    // alert(updateIndex)
    let element
    productInfoArr =JSON.parse(localStorage.getItem("itemInfo"))?JSON.parse(localStorage.getItem("itemInfo")):[];
    productInfoArr.forEach((element, ind) => {
        if(ind == updateIndex){
           
           element.productPrice = productPrice.value;
           element.productName = productName.value;
           element.productQuantity = productQuantity.value;
            element = Object.assign({},element)
            // console.log(productInfoArr);
            productInfoArr[updateIndex] = element;
            localStorage.setItem("itemInfo", JSON.stringify(productInfoArr));
            // console.log(productInfoArr);
        }
       
        
       
 })
// window.location.reload();
}
var deletedData;
function handleDelete(index){
    alert("Product has been removed");
     productInfoArr =JSON.parse(localStorage.getItem("itemInfo"))?JSON.parse(localStorage.getItem("itemInfo")):[];
 deletedData=productInfoArr.filter((item,ind)=>{
        return ind!= index
    })
   
    var data=JSON.stringify(deletedData)

    localStorage.setItem('itemInfo',data)

    window.location.reload()
}
// console.log(productInfoArr);

// user page 


// displayUserProducts();


// function updateItems(index){

    