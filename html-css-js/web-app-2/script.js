const products=[
{
        name:"Product1",
        desc:"This is product 1",
        price:1000,
        image:"https://picsum.photos/id/299/250/250"
    },
    {
        name:"Product2",
        desc:"This is product 2",
        price:2000,
        image:"https://picsum.photos/id/300/250/250"
    },
    {
        name:"Product3",
        desc:"This is product 3",
        price:3000,
        image:"https://picsum.photos/id/301/250/250"
    },
    {
        name:"Product4",
        desc:"This is product 4",
        price:4000,
        image:"https://picsum.photos/id/302/250/250"
    },
    {
        name:"Product5",
        desc:"This is product 5",
        price:5000,
        image:"https://picsum.photos/id/305/250/250"
    },  
    {
        name:"Product6",
        desc:"This is product 6",
        price:6000,
        image:"https://picsum.photos/id/304/250/250"
    }
]


function showProducts(){
    let str = `<div class="row">`;
    products.map(e=>{
    str = str + `
    <div class="box">
    <img src=${e.image}/><hr>
    <h3 align="center">${e.name}</h3>
    <p>${e.desc}</p>
    <h5>${e.price}</h5>
    <center><button>Add to Cart</button></center>
    </div>
      `
  })
  str = str + `</div>`;

    root.innerHTML=str;
}