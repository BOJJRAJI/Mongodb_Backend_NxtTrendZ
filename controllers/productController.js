const Product= require("../models/productModel")

const createProduct=async(req,res)=>{
    try{
        const {name,category,price,description,stock}=req.body;
        const product = await Product.create({
            name,category,price,description,stock
        })
        res.status(201).json(product)
    }
    catch(err){
        res.status(400).json({ message: err.message });
    }
}

const getAllProducts = async (req, res) => {

  try{
   let filters ={}
   if (req.query.minPrice){
      filters.price={...filters.price,$gte:Number(req.query.minPrice)}
   }
   if (req.query.maxPrice){
      filters.price={...filters.price,$lte:Number(req.query.maxPrice)}
   }

   if (req.query.category){
    filters.category=req.query.category
   }

   if(req.query.search){
    filters.name={$regex:req.query.search,$options:"i"}
   }

   let sortByOptions={}

   if(req.query.sortBy){
      const order = req.query.order === "desc" ? -1 : 1;
      sortByOptions[req.query.sortBy] = order;
   }

   const page = parseInt(req.query.page, 10) || 1;
   const limit = parseInt(req.query.limit, 10) || 10;
    const skip = (page - 1) * limit;

   const products = await Product.find(filters).sort(sortByOptions).skip(skip).limit(limit);
    res.status(200).json(products);
  }

   catch (err) {
   res.status(500).json({ message: err.message });
   }

}

const getProductById= async(req,res)=>{
    try{

        const getProduct=await Product.findById(req.params.id)

        if(!getProduct){
            return res.status(404).json({message:"Product not found"})
        }
        res.status(200).json(getProduct)

    }
    catch(err){
        res.status(500).json({ message: err.message });
    }
}

const updateProduct=async(req,res)=>{
   try{

     const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });

 if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json(product);

   }

   catch(err){
        res.status(500).json({ message: err.message });
    }
}

const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.status(200).json({ message: 'Product  deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};





module.exports={createProduct,deleteProduct,getAllProducts,updateProduct,getProductById}
