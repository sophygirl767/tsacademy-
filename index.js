 const express = require ('express');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
// in- memory storage
let products = [];
let nextld = 1;

app.listen(PORT, () => {
    console.log(`Server started at http://localhost:${PORT}`)
})


app.post('/products', (req, res) => {

    const {name, price, description } = req.body;

    const newproduct = {
        id: nextld++,
        name: name,
        price: price,
        description: description || ''
    };

    products.push (newproduct);

    return res.status(201).json({
        message: 'product created successfully',
        products: newproduct
    });
});   

   // Get product by id 
app.get ('/product/:id', (req, res) => {
    const id = number(req.params.id);
    const product = products.find(item =>item.id === id);

    if (!product){
        return res.status(404).json({
            message: 'product not found'
        });
    }

    res.status(200).json({
        message: 'product found successfully',
        product: product
    });
});


//updated product 
app.put('/products/:id',(req, res) => {
    const id = number (req.params.id);

    const product = products.find(item => item.id ===id);

    if (!product) {
        return res.status(404).json({
            messages:'product not found'
        });
    }

    if (name !== undefined) {
        product.name = req.body.name || product.name;
    }

    if (price !== undefined){
        product.price = req.body.price || product.price;
    }

    if (descruption  !== undefined){
        product.description = req.body.description || product.description;
    }

    res.status(200).json({
        message : 'product updated successfully',
        product: product 
    });
});

//Delete product 
app.delete('/products/:id', (req, res) => {
    const product_id = Number(req.params.id, 10);

    const product = products.findIndex(p => p.id == product_id);

    if (product == -1) {
        return res.status(404).send("Product not found");
    }

    const deletedProduct = products.splice(product, -1)[0];

    return res.status(200).json({
        message: "Product deleted successfully",
        product: deletedProduct
    })
}); 


app.get('/', (req, res) => {
    res.status(200).json("Sever started, ready to use");
}) 