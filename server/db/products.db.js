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

module.exports = {
  getAllProducts,
  getProductsLessThanDB,
  getProductsByCategoryPriceDB
};