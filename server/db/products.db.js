const supabaseCli = require("../services/supabase.service");

// Obtener todos los productos

const getAllProducts = async () => {
  const { data: products, error } = await supabaseCli
    .from('products')
    .select('*')

  if (error) {
    console.error("Error en getAllProducts:", error.message)
    return null
  }

  console.log("Productos:", products)
  return products
}

// Obtener productos menores que un valor fijo

const getProductsLessThanDB = async (number) => {
  const { data: products, error } = await supabaseCli
    .from('products')
    .select("*")
    // Filter
    .lt('price', number) // Filtrar donde price (columna) sea number LESS THAN
  if (error) {
    console.error("Error en filtrar productos", error.message)
    return null
  }
  console.log("Productos filtrados:", products)
  return products
}

const getProductsByCategoryPriceDB = async (price, category) => {
  const { data: products, error } = await supabaseCli
  .from('products')
  .select('*')
  .eq('category', 'electronics')
  .gt('price', price)
  if(error) {
    console.error('Error al filtrar productoss', error.message)
    return null
  }
  console.log('Productos filtrados:', products)
  return products
}

const getTenProductsDB = async () => {
  const { data: products, error } = await supabaseCli
    .from('products')
    .select('*')
    .range(0, 9) // Get 10 products

  if (error) {
    console.error("Error en getTenProducts:", error.message)
    return null
  }

  console.log("Productos:", products)
  return products
}

const getUserProductsDB = async (userID) => {
  const { data: products, error } = await supabaseCli
    .from('products')
    .select('*')
    .eq('user_id', userID)
  if (error) {
    console.error("Error en getUserProducts:", error.message)
    return null
  }

  console.log("Productos del Usuario:", products)
  return products
}

module.exports = {
  getAllProducts,
  getProductsLessThanDB,
  getProductsByCategoryPriceDB,
  getTenProductsDB,
  getUserProductsDB
};