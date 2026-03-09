function AdminDashboard({ onLogout }) {

const products = [

{
name:"Philosopher Stone",
img:"https://covers.openlibrary.org/b/id/7984916-L.jpg"
},

{
name:"Chamber Secrets",
img:"https://covers.openlibrary.org/b/id/8231856-L.jpg"
},

{
name:"Prisoner Azkaban",
img:"https://covers.openlibrary.org/b/id/8225265-L.jpg"
},

{
name:"Goblet of Fire",
img:"https://covers.openlibrary.org/b/id/8231993-L.jpg"
},

{
name:"Order of Phoenix",
img:"https://covers.openlibrary.org/b/id/8235080-L.jpg"
},

{
name:"Half Blood Prince",
img:"https://covers.openlibrary.org/b/id/8235045-L.jpg"
},

{
name:"Deathly Hallows",
img:"https://covers.openlibrary.org/b/id/8235116-L.jpg"
},

{
name:"Fantastic Beasts",
img:"https://covers.openlibrary.org/b/id/8234614-L.jpg"
}

]

return(

<div className="main-container">

<div className="dashboard-box">

<div className="top-bar">

<h2>Hogwarts Library 🪄</h2>

<button className="logout-btn" onClick={onLogout}>
Logout
</button>

</div>

<h3 className="sub-title">Harry Potter Books</h3>

<div className="product-grid">

{products.map((p,index)=>(
<div className="product-card" key={index}>

<img src={p.img} alt={p.name}/>

<p>{p.name}</p>

</div>
))}

</div>

</div>

</div>

)

}

export default AdminDashboard