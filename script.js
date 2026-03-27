let products = [
    {id: 1, name:"Laptop Dell XPS 13", price: 28500000, inventory:12},
    {id: 2, name:"Chuột Logitech MX Master", price: 1850000, inventory: 34},
    {id: 3, name:"Bàn phím Keychron K2", price: 22000000, inventory: 7},
    {id: 4, name:"Áo thun Basic Uniqlo", price: 390000, inventory: 0},
    {id: 5, name:"Cà phê rang xay 500g", price: 185000, inventory: 58},
];

let tbodyElement = document.getElementById("tbody");
let formElement = document.getElementById("form");
let inputName = document.getElementById("iName");
let inputPrice = document.getElementById("iPrice");
let inputInventory = document.getElementById("iStock");
let btnSubmit = document.getElementById("btnSubmit");
let titleElement = document.getElementById("formmm");

const saveData = () => {
    localStorage.setItem("listProducts", JSON.stringify(products));
};

const getData = () => {
    const data = localStorage.getItem("listProducts");
    if (data) {
        products = JSON.parse(data);
    }
};

let renderData = () => {
    tbodyElement.innerHTML = "";

    products.forEach((item, index) => {
        let tr = document.createElement("tr");

        tr.innerHTML = `
        <td>${index + 1}</td>
        <td>${item.name}</td>
        <td>${item.price}</td>
        <td>${item.inventory}</td>
        <td>
            <button class ="btn-edit btn-sm btn" onclick="updateProduct(${item.id})">Sửa</button>
            <button class = "btn-del btn-sm btn" onclick="deleteProduct(${item.id})">Xóa</button>
        </td>`;

        tbodyElement.appendChild(tr);
    });
};
getData();  
saveData();

renderData();

btnSubmit.addEventListener("click", (e) => {
    e.preventDefault();

    const newName = inputName.value.trim();
    const newPrice = Number(inputPrice.value);
    const newInventory = Number(inputInventory.value);

    
    if(!newName){
        alert("Tên sản phẩm không được để trống");
        return;
    }
    if(newPrice < 0){
        alert("Giá phải là số dương lớn hơn 0");
        return;
    }
    if(newInventory <= 0){
        alert("Tổn kho phải là số nguyên lớn lơn hoặc bằng 0");
        return;
    }
    const newProduct = {
        id: Date.now(),
        name: newName,
        price: newPrice,
        inventory: newInventory
    };

    products.push(newProduct);
    alert("thêm sản phẩm thành công")
    saveData();
    renderData();

    formElement.reset();
});

const deleteProduct = (id) =>{
    if(confirm("Bạn có chắc chắn muốn xóa không?") ==true){
        products = products.filter(s => s.id !==id);
        saveData();
        renderData();
    }
}
let editId = null;
const updatebtn = document.getElementById("up");
const cancelbtn = document.getElementById("can");
const updateProduct = (id) =>{
    btnSubmit.style.display = "none";
    updatebtn.style.display = "inline-block";
    cancelbtn.style.display = "inline-block";
    let p = products.find(s => s.id === id);

    inputName.value = p.name;
    inputPrice.value = p.price;
    inputInventory.value = p.inventory;
    editId = id;
}
const update = () =>{
    let index = products.findIndex((item)=>{
        return item.id == editId;
    })

    products[index].name = inputName.value;
    products[index].price = inputPrice.value;
    products[index].inventory = inputInventory.value;

    saveData();
    renderData();

    inputName.value = "";
    inputPrice.value = "";
    inputInventory.value = "";

    btnSubmit.style.display ="inline-block";
    updatebtn.style.display = "none";
    cancelbtn.style.display = "none";
}
updatebtn.addEventListener("click",update);